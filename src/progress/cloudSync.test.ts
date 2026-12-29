import { beforeEach, describe, expect, it, vi } from 'vitest'
import { progressStore } from './progressStore'
import {
  CloudError,
  clearCloudSession,
  loginCloudAccount,
  readCloudSession,
  registerCloudAccount,
  resetCloudProgress,
  syncCloudProgress,
} from './cloudSync'

function createStorage(): Storage {
  const map = new Map<string, string>()
  return {
    get length() {
      return map.size
    },
    clear: () => map.clear(),
    getItem: (key: string) => map.get(key) ?? null,
    key: (index: number) => [...map.keys()][index] ?? null,
    removeItem: (key: string) => {
      map.delete(key)
    },
    setItem: (key: string, value: string) => {
      map.set(key, String(value))
    },
  }
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function mockFetch(handler: (url: string, init?: RequestInit) => Response | Promise<Response>) {
  const fn = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url
    return Promise.resolve(handler(url, init))
  })
  vi.stubGlobal('fetch', fn)
  return fn
}

function authHeader(init?: RequestInit): string | null {
  return new Headers(init?.headers).get('Authorization')
}

describe('cloudSync 前端同步流程', () => {
  beforeEach(() => {
    vi.unstubAllGlobals()
    vi.stubGlobal('localStorage', createStorage())
    progressStore.clear()
    clearCloudSession()
  })

  it('未登录时只使用本机进度，不请求云端', async () => {
    progressStore.record('apple', 2)
    const fetchMock = mockFetch(() => {
      throw new Error('未登录不应请求云端')
    })
    const progress = await syncCloudProgress()
    expect(progress.apple?.stars).toBe(2)
    expect(fetchMock).not.toHaveBeenCalled()
    expect(readCloudSession()).toBeNull()
  })

  it('旧版本的匿名会话会被清理并按未登录处理', async () => {
    localStorage.setItem('sixsix.cloud.session.v1', JSON.stringify({ token: 'guest-token', username: null }))
    expect(readCloudSession()).toBeNull()
    expect(localStorage.getItem('sixsix.cloud.session.v1')).toBeNull()
  })

  it('同步时上报本机进度并合并云端进度', async () => {
    progressStore.record('apple', 1)
    const storage = localStorage
    storage.setItem('sixsix.cloud.session.v1', JSON.stringify({ token: 't1', username: 'mama' }))
    let receivedItems: unknown = null
    mockFetch((url, init) => {
      if (url === '/api/progress/sync') {
        expect(authHeader(init)).toBe('Bearer t1')
        receivedItems = JSON.parse(String(init?.body)).items
        return jsonResponse({
          progress: [
            { lesson_id: 'apple', stars: 3 },
            { lesson_id: 'water', stars: 2 },
          ],
        })
      }
      throw new Error(`unexpected url ${url}`)
    })

    const merged = await syncCloudProgress()
    expect(receivedItems).toEqual([{ lesson_id: 'apple', stars: 1 }])
    expect(merged.apple?.stars).toBe(3)
    expect(merged.water?.stars).toBe(2)
    expect(progressStore.all().apple?.stars).toBe(3)
  })

  it('注册新账号不需要游客令牌，并立刻把当前进度同步到云端', async () => {
    progressStore.record('apple', 2)
    localStorage.setItem('sixsix.cloud.session.v1', JSON.stringify({ token: 'guest-token', username: null }))
    const fetchMock = mockFetch((url, init) => {
      if (url === '/api/session/register') {
        expect(authHeader(init)).toBeNull()
        expect(JSON.parse(String(init?.body))).toEqual({ username: 'mama', password: 'secret123' })
        return jsonResponse({ token: 'account-token', username: 'mama' })
      }
      if (url === '/api/progress/sync') {
        expect(authHeader(init)).toBe('Bearer account-token')
        expect(JSON.parse(String(init?.body)).items).toEqual([{ lesson_id: 'apple', stars: 2 }])
        return jsonResponse({ progress: [{ lesson_id: 'apple', stars: 2 }] })
      }
      throw new Error(`unexpected url ${url}`)
    })

    const result = await registerCloudAccount('Mama', 'secret123')
    expect(result).toMatchObject({ username: 'mama', synced: true })
    expect(readCloudSession()).toEqual({ token: 'account-token', username: 'mama' })
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('登录已有账号：合并云端与本机进度（取较大星星）并回写云端', async () => {
    progressStore.record('apple', 1)
    progressStore.record('water', 3)
    let syncedItems: unknown = null
    mockFetch((url, init) => {
      if (url === '/api/session/login') {
        expect(JSON.parse(String(init?.body))).toEqual({ username: 'mama', password: 'secret123' })
        return jsonResponse({
          token: 'login-token',
          username: 'mama',
          progress: [
            { lesson_id: 'apple', stars: 3 },
            { lesson_id: 'tree', stars: 2 },
          ],
        })
      }
      if (url === '/api/progress/sync') {
        expect(authHeader(init)).toBe('Bearer login-token')
        syncedItems = JSON.parse(String(init?.body)).items
        return jsonResponse({
          progress: [
            { lesson_id: 'apple', stars: 3 },
            { lesson_id: 'tree', stars: 2 },
            { lesson_id: 'water', stars: 3 },
          ],
        })
      }
      throw new Error(`unexpected url ${url}`)
    })

    const result = await loginCloudAccount('Mama', 'secret123')
    expect(result).toMatchObject({ username: 'mama', synced: true })
    expect(readCloudSession()).toEqual({ token: 'login-token', username: 'mama' })
    expect(syncedItems).toEqual([
      { lesson_id: 'apple', stars: 3 },
      { lesson_id: 'water', stars: 3 },
      { lesson_id: 'tree', stars: 2 },
    ])
    expect(result.progress.apple?.stars).toBe(3)
    expect(result.progress.water?.stars).toBe(3)
    expect(result.progress.tree?.stars).toBe(2)
  })

  it('密码错误时返回服务端提示，不影响本地进度', async () => {
    mockFetch(() => jsonResponse({ error: '账号或密码不对' }, 401))
    await expect(loginCloudAccount('mama', 'wrong-pass')).rejects.toMatchObject({
      kind: 'unauthorized',
      message: '账号或密码不对',
    })
    expect(readCloudSession()).toBeNull()
  })

  it('云函数不可用（返回 HTML）时抛出 invalid-response，本地进度保留', async () => {
    progressStore.record('apple', 2)
    localStorage.setItem('sixsix.cloud.session.v1', JSON.stringify({ token: 't1', username: 'mama' }))
    mockFetch(
      () =>
        new Response('<!doctype html><html></html>', {
          status: 200,
          headers: { 'Content-Type': 'text/html' },
        }),
    )
    await expect(syncCloudProgress()).rejects.toBeInstanceOf(CloudError)
    await expect(syncCloudProgress()).rejects.toMatchObject({ kind: 'invalid-response' })
    expect(progressStore.all().apple?.stars).toBe(2)
  })

  it('令牌失效（401）时清理本地会话', async () => {
    localStorage.setItem('sixsix.cloud.session.v1', JSON.stringify({ token: 'stale', username: 'mama' }))
    mockFetch(() => jsonResponse({ error: '登录已失效，请重新登录' }, 401))
    await expect(syncCloudProgress()).rejects.toMatchObject({ kind: 'unauthorized' })
    expect(readCloudSession()).toBeNull()
  })

  it('重置记录会调用云端清空接口', async () => {
    localStorage.setItem('sixsix.cloud.session.v1', JSON.stringify({ token: 't1', username: 'mama' }))
    let called = false
    mockFetch((url, init) => {
      expect(url).toBe('/api/progress/reset')
      expect(authHeader(init)).toBe('Bearer t1')
      called = true
      return jsonResponse({ ok: true })
    })
    await resetCloudProgress()
    expect(called).toBe(true)
  })

  it('离线重置先记待清理标记，下次同步前先清空云端', async () => {
    localStorage.setItem('sixsix.cloud.session.v1', JSON.stringify({ token: 't1', username: 'mama' }))
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValueOnce(new Error('offline')),
    )
    await expect(resetCloudProgress()).rejects.toMatchObject({ kind: 'network' })
    expect(localStorage.getItem('sixsix.cloud.resetPending.v1')).toBe('1')

    const paths: string[] = []
    mockFetch((url) => {
      paths.push(url)
      if (url === '/api/progress/reset') return jsonResponse({ ok: true })
      if (url === '/api/progress/sync') return jsonResponse({ progress: [] })
      throw new Error(`unexpected url ${url}`)
    })
    await syncCloudProgress()
    expect(paths).toEqual(['/api/progress/reset', '/api/progress/sync'])
    expect(localStorage.getItem('sixsix.cloud.resetPending.v1')).toBeNull()
  })
})