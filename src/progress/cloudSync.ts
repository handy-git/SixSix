import { progressStore, type CloudProgressItem, type LessonProgress } from '@/progress/progressStore'

export interface CloudSession {
  token: string
  username: string | null
}

export type CloudErrorKind = 'network' | 'invalid-response' | 'api' | 'unauthorized'

export class CloudError extends Error {
  kind: CloudErrorKind
  status?: number

  constructor(kind: CloudErrorKind, message: string, status?: number) {
    super(message)
    this.kind = kind
    this.status = status
  }
}

const SESSION_KEY = 'sixsix.cloud.session.v1'
const PENDING_RESET_KEY = 'sixsix.cloud.resetPending.v1'
const REQUEST_TIMEOUT_MS = 10000

function hasPendingReset(): boolean {
  try {
    return localStorage.getItem(PENDING_RESET_KEY) === '1'
  } catch {
    return false
  }
}

function setPendingReset(pending: boolean): void {
  try {
    if (pending) localStorage.setItem(PENDING_RESET_KEY, '1')
    else localStorage.removeItem(PENDING_RESET_KEY)
  } catch {
    // 忽略本地存储不可用
  }
}

function readStoredSession(): CloudSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    const { token, username } = parsed as { token?: unknown; username?: unknown }
    if (typeof token !== 'string' || !token) return null
    return { token, username: typeof username === 'string' && username ? username : null }
  } catch {
    return null
  }
}

function storeSession(session: CloudSession): void {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  } catch {
    // 忽略本地存储不可用
  }
}

export function readCloudSession(): CloudSession | null {
  return readStoredSession()
}

export function clearCloudSession(): void {
  setPendingReset(false)
  try {
    localStorage.removeItem(SESSION_KEY)
  } catch {
    // 忽略本地存储不可用
  }
}

async function requestJson<T>(path: string, payload: unknown, token?: string): Promise<T> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  let response: Response
  try {
    response = await fetch(path, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
  } catch {
    throw new CloudError('network', '云同步暂时连不上，进度已保存在本机')
  } finally {
    clearTimeout(timer)
  }

  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) {
    // 本地 vite dev 或未部署云函数时会回退到 index.html
    throw new CloudError('invalid-response', '云同步暂时不可用，进度已保存在本机')
  }

  let data: unknown
  try {
    data = await response.json()
  } catch {
    throw new CloudError('invalid-response', '云同步暂时不可用，进度已保存在本机')
  }
  const body = (data && typeof data === 'object' ? data : {}) as { error?: unknown }
  if (!response.ok) {
    const message = typeof body.error === 'string' && body.error ? body.error : '操作失败，请稍后再试'
    if (response.status === 401) throw new CloudError('unauthorized', message, 401)
    throw new CloudError('api', message, response.status)
  }
  return data as T
}

let guestPromise: Promise<CloudSession> | null = null

/** 确保本机有默认用户令牌（没有就向云端申请一个匿名用户） */
export async function ensureCloudSession(): Promise<CloudSession> {
  const existing = readCloudSession()
  if (existing) return existing
  if (!guestPromise) {
    guestPromise = requestJson<{ token?: unknown }>('/api/session/guest', {})
      .then((data) => {
        if (typeof data.token !== 'string' || !data.token) {
          throw new CloudError('invalid-response', '云同步暂时不可用，进度已保存在本机')
        }
        const session: CloudSession = { token: data.token, username: null }
        storeSession(session)
        return session
      })
      .finally(() => {
        guestPromise = null
      })
  }
  return guestPromise
}

/** 上传本机进度并取回合并后的完整进度（同一关取较大星星数），同时写回本地 */
export async function syncCloudProgress(): Promise<Record<string, LessonProgress>> {
  const session = await ensureCloudSession()
  let data: { progress?: unknown }
  try {
    if (hasPendingReset()) {
      await requestJson<{ ok?: unknown }>('/api/progress/reset', {}, session.token)
      setPendingReset(false)
    }
    data = await requestJson<{ progress?: unknown }>(
      '/api/progress/sync',
      { items: progressStore.toCloudItems() },
      session.token,
    )
  } catch (error) {
    if (error instanceof CloudError && error.kind === 'unauthorized') clearCloudSession()
    throw error
  }
  return progressStore.merge(data.progress)
}

export interface AccountSyncResult {
  username: string
  progress: Record<string, LessonProgress>
  synced: boolean
  warning?: string
}

function warningOf(error: unknown): string {
  return error instanceof Error && error.message ? error.message : '进度同步失败，稍后会自动重试'
}

/** 把当前默认用户升级为账号，并立即把本机进度保存到云端 */
export async function registerCloudAccount(username: string, password: string): Promise<AccountSyncResult> {
  const session = await ensureCloudSession()
  let data: { username?: unknown }
  try {
    data = await requestJson<{ username?: unknown }>(
      '/api/session/register',
      { username: username.trim().toLowerCase(), password },
      session.token,
    )
  } catch (error) {
    if (error instanceof CloudError && error.kind === 'unauthorized') clearCloudSession()
    throw error
  }
  const next: CloudSession = {
    token: session.token,
    username: typeof data.username === 'string' && data.username ? data.username : username.trim().toLowerCase(),
  }
  storeSession(next)
  try {
    const progress = await syncCloudProgress()
    return { username: next.username ?? '', progress, synced: true }
  } catch (error) {
    return { username: next.username ?? '', progress: progressStore.all(), synced: false, warning: warningOf(error) }
  }
}

/** 登录已有账号：先取回云端进度并与本机按“每关取较大星星”合并，再把合并结果写回云端 */
export async function loginCloudAccount(username: string, password: string): Promise<AccountSyncResult> {
  const data = await requestJson<{ token?: unknown; username?: unknown; progress?: unknown }>(
    '/api/session/login',
    { username: username.trim().toLowerCase(), password },
  )
  if (typeof data.token !== 'string' || !data.token) {
    throw new CloudError('invalid-response', '云同步返回的数据不完整，请稍后再试')
  }
  const account = typeof data.username === 'string' && data.username ? data.username : username.trim().toLowerCase()
  setPendingReset(false)
  storeSession({ token: data.token, username: account })
  progressStore.merge(data.progress)
  try {
    const progress = await syncCloudProgress()
    return { username: account, progress, synced: true }
  } catch (error) {
    return { username: account, progress: progressStore.all(), synced: false, warning: warningOf(error) }
  }
}

/** 清空当前用户在云端的进度；没有会话时什么都不做 */
export async function resetCloudProgress(): Promise<void> {
  const session = readCloudSession()
  if (!session) return
  try {
    await requestJson<{ ok?: unknown }>('/api/progress/reset', {}, session.token)
    setPendingReset(false)
  } catch (error) {
    if (error instanceof CloudError && error.kind === 'unauthorized') {
      clearCloudSession()
      setPendingReset(false)
    } else if (error instanceof CloudError && (error.kind === 'network' || error.kind === 'invalid-response')) {
      // 离线时先记一笔，下次能连上云端时先清空再同步
      setPendingReset(true)
    }
    throw error
  }
}

export type { CloudProgressItem }