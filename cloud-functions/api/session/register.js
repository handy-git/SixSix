// POST /api/session/register — 创建注册账号（只有这里和登录会写入 users 表）
import {
  createToken,
  DbError,
  getDb,
  handleError,
  hashPassword,
  hashToken,
  HttpError,
  isUniqueViolation,
  isValidPassword,
  json,
  newSalt,
  normalizeUsername,
  readJson,
} from '../../_shared.js'

export async function onRequestPost({ env, request }) {
  try {
    const db = getDb(env)
    const body = await readJson(request)
    if (!body) throw new HttpError(400, '请求格式不正确')
    const username = normalizeUsername(body.username)
    if (!username) throw new HttpError(400, '账号名需为 3–20 位中文、字母、数字或下划线')
    if (!isValidPassword(body.password)) throw new HttpError(400, '密码长度需为 6–64 位')

    const { data: existing, error: findError } = await db
      .from('users')
      .select('id')
      .eq('username', username)
      .maybeSingle()
    if (findError) throw new DbError(findError)
    if (existing) throw new HttpError(409, '这个账号名已经被使用了')

    const salt = newSalt()
    const passwordHash = await hashPassword(body.password, salt)
    const token = createToken()
    const { error: insertError } = await db.from('users').insert({
      username,
      password_salt: salt,
      password_hash: passwordHash,
      token_hash: hashToken(token),
    })
    if (insertError) {
      if (isUniqueViolation(insertError)) throw new HttpError(409, '这个账号名已经被使用了')
      throw new DbError(insertError)
    }

    return json({ token, username })
  } catch (error) {
    return handleError(error)
  }
}
