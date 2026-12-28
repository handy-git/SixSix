// POST /api/session/register — 把当前默认用户升级为账号（同一行，进度保留）
import {
  DbError,
  fail,
  getDb,
  handleError,
  hashPassword,
  HttpError,
  isUniqueViolation,
  isValidPassword,
  json,
  newSalt,
  normalizeUsername,
  readJson,
  requireUser,
} from '../../_shared.js'

export async function onRequestPost({ env, request }) {
  try {
    const db = getDb(env)
    const body = await readJson(request)
    if (!body) throw new HttpError(400, '请求格式不正确')
    const username = normalizeUsername(body.username)
    if (!username) throw new HttpError(400, '账号名需为 3–20 位中文、字母、数字或下划线')
    if (!isValidPassword(body.password)) throw new HttpError(400, '密码长度需为 6–64 位')

    const user = await requireUser(db, request)
    if (user.username) throw new HttpError(409, '这个账号已经设置过了，请直接登录')

    const { data: existing, error: findError } = await db
      .from('users')
      .select('id')
      .eq('username', username)
      .maybeSingle()
    if (findError) throw new DbError(findError)
    if (existing) throw new HttpError(409, '这个账号名已经被使用了')

    const salt = newSalt()
    const passwordHash = await hashPassword(body.password, salt)
    const { error: updateError } = await db
      .from('users')
      .update({
        username,
        password_salt: salt,
        password_hash: passwordHash,
        updated_at: new Date().toISOString(),
      })
      .eq('id', user.id)
    if (updateError) {
      if (isUniqueViolation(updateError)) throw new HttpError(409, '这个账号名已经被使用了')
      throw new DbError(updateError)
    }

    return json({ ok: true, username })
  } catch (error) {
    return handleError(error)
  }
}