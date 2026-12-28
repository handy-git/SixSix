// POST /api/progress/reset — 清空当前用户在云端的全部进度（配合设置里的“重置记录”）
import { DbError, getDb, handleError, json, requireUser } from '../../_shared.js'

export async function onRequestPost({ env, request }) {
  try {
    const db = getDb(env)
    const user = await requireUser(db, request)
    const { error } = await db.from('lesson_progress').delete().eq('user_id', user.id)
    if (error) throw new DbError(error)
    return json({ ok: true })
  } catch (error) {
    return handleError(error)
  }
}