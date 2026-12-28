// POST /api/session/login — 账号密码登录，换新令牌并返回整份进度
import {
  createToken,
  DbError,
  fail,
  getDb,
  getProgress,
  handleError,
  hashToken,
  HttpError,
  isValidPassword,
  json,
  normalizeUsername,
  readJson,
  verifyPassword,
} from '../../_shared.js'

export async function onRequestPost({ env, request }) {
  try {
    const db = getDb(env)
    const body = await readJson(request)
    if (!body) throw new HttpError(400, '请求格式不正确')
    const username = normalizeUsername(body.username)
    if (!username || !isValidPassword(body.password)) throw new HttpError(400, '账号或密码格式不正确')

    const { data: user, error: findError } = await db
      .from('users')
      .select('id, username, password_salt, password_hash')
      .eq('username', username)
      .maybeSingle()
    if (findError) throw new DbError(findError)
    if (!user || !user.password_hash || !(await verifyPassword(body.password, user))) {
      return fail(401, '账号或密码不对')
    }

    const token = createToken()
    const { error: updateError } = await db
      .from('users')
      .update({ token_hash: hashToken(token), updated_at: new Date().toISOString() })
      .eq('id', user.id)
    if (updateError) throw new DbError(updateError)

    const progress = await getProgress(db, user.id)
    return json({ token, username: user.username, progress })
  } catch (error) {
    return handleError(error)
  }
}