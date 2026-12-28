// POST /api/session/guest — 进站没有令牌时创建默认匿名用户
import { createToken, DbError, getDb, handleError, hashToken, json } from '../../_shared.js'

export async function onRequestPost({ env }) {
  try {
    const db = getDb(env)
    const token = createToken()
    const { error } = await db.from('users').insert({ token_hash: hashToken(token) })
    if (error) throw new DbError(error)
    return json({ token })
  } catch (error) {
    return handleError(error)
  }
}