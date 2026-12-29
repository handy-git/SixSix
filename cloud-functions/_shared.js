// 云函数内部共享工具（下划线开头，不会被当成接口路由）。
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import { createClient } from '@edgeone/makers-pg'

const scryptAsync = promisify(scrypt)

/** 业务错误：直接把 message 返回给前端 */
export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

/** 数据库错误：只记录错误码与信息，不把内部细节返回给前端 */
export class DbError extends Error {
  constructor(cause) {
    super('database error')
    this.cause = cause
  }
}

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  })
}

export function fail(status, message) {
  return json({ error: message }, status)
}

export function handleError(error) {
  if (error instanceof HttpError) return fail(error.status, error.message)
  if (error instanceof DbError) {
    const cause = error.cause
    console.error('[cloud-sync] db error', cause?.code ?? '', cause?.message ?? '')
  } else {
    console.error('[cloud-sync] error', error instanceof Error ? error.message : 'unknown')
  }
  return fail(500, '云端暂时不可用，请稍后再试')
}

/** 读取项目绑定的 PostgreSQL（变量前缀 SIX，私钥只在云函数里使用） */
export function getDb(env) {
  const url = env?.SIX_URL
  const key = env?.SIX_SECRET_KEY
  if (!url || !key) throw new HttpError(500, '云数据库还没有配置好')
  return createClient(url, key)
}

export async function readJson(request) {
  try {
    const body = await request.json()
    if (!body || typeof body !== 'object' || Array.isArray(body)) return null
    return body
  } catch {
    return null
  }
}

export function createToken() {
  return randomBytes(32).toString('base64url')
}

export function hashToken(token) {
  return createHash('sha256').update(token).digest('hex')
}

function bearerToken(request) {
  const header = request.headers.get('authorization') ?? ''
  const match = /^Bearer\s+([A-Za-z0-9._~+/=-]+)$/i.exec(header)
  return match ? match[1] : null
}

/** 根据 Bearer 令牌找到当前用户；找不到抛 401 */
export async function requireUser(db, request) {
  const token = bearerToken(request)
  if (!token) throw new HttpError(401, '登录已失效，请重新登录')
  const { data, error } = await db
    .from('users')
    .select('id, username, password_salt, password_hash')
    .eq('token_hash', hashToken(token))
    .maybeSingle()
  if (error) throw new DbError(error)
  if (!data || !data.username) throw new HttpError(401, '登录已失效，请重新登录')
  return data
}

/** 账号名：3–20 位中文、字母、数字、下划线；统一转小写 */
export function normalizeUsername(raw) {
  if (typeof raw !== 'string') return null
  const name = raw.trim().toLowerCase()
  if (!/^[a-z0-9_\u4e00-\u9fff]{3,20}$/.test(name)) return null
  return name
}

export function isValidPassword(raw) {
  return typeof raw === 'string' && raw.length >= 6 && raw.length <= 64
}

export function newSalt() {
  return randomBytes(16).toString('hex')
}

export async function hashPassword(password, saltHex) {
  const derived = await scryptAsync(password, Buffer.from(saltHex, 'hex'), 64)
  return Buffer.from(derived).toString('hex')
}

export async function verifyPassword(password, user) {
  if (!user.password_salt || !user.password_hash) return false
  const actual = Buffer.from(await hashPassword(password, user.password_salt), 'hex')
  const expected = Buffer.from(user.password_hash, 'hex')
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}

export function isUniqueViolation(error) {
  return error?.code === '23505' || /duplicate key|unique constraint/i.test(error?.message ?? '')
}

/** 校验并整理前端上报的进度：[{ lesson_id, stars }]，同一关去重取最大，忽略 0 星 */
export function normalizeProgressItems(raw) {
  if (!Array.isArray(raw) || raw.length > 500) throw new HttpError(400, '进度数据格式不正确')
  const byLesson = new Map()
  for (const item of raw) {
    if (!item || typeof item !== 'object') throw new HttpError(400, '进度数据格式不正确')
    const id = item.lesson_id
    const stars = Number(item.stars)
    if (typeof id !== 'string' || !/^[a-z0-9-]{1,32}$/.test(id)) throw new HttpError(400, '进度数据格式不正确')
    if (!Number.isInteger(stars) || stars < 0 || stars > 3) throw new HttpError(400, '进度数据格式不正确')
    if (stars > 0) byLesson.set(id, Math.max(byLesson.get(id) ?? 0, stars))
  }
  return [...byLesson].map(([lesson_id, stars]) => ({ lesson_id, stars }))
}

export async function getProgress(db, userId) {
  const { data, error } = await db
    .from('lesson_progress')
    .select('lesson_id, stars')
    .eq('user_id', userId)
    .order('lesson_id')
  if (error) throw new DbError(error)
  return (data ?? []).map((row) => ({ lesson_id: row.lesson_id, stars: Number(row.stars) }))
}