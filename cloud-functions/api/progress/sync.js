// POST /api/progress/sync — 按「同一关取较大星星数」合并进度，并返回整份进度
import {
  DbError,
  getDb,
  getProgress,
  handleError,
  HttpError,
  json,
  normalizeProgressItems,
  readJson,
  requireUser,
} from '../../_shared.js'

export async function onRequestPost({ env, request }) {
  try {
    const db = getDb(env)
    const user = await requireUser(db, request)
    const body = await readJson(request)
    if (!body) throw new HttpError(400, '请求格式不正确')
    const items = normalizeProgressItems(body.items)

    if (items.length === 0) {
      return json({ progress: await getProgress(db, user.id) })
    }

    const { data, error } = await db.rpc('sync_lesson_progress', {
      p_user_id: user.id,
      p_items: items,
    })
    if (error) throw new DbError(error)

    const progress = (data ?? [])
      .map((row) => ({ lesson_id: row.lesson_id, stars: Number(row.stars) }))
      .sort((a, b) => a.lesson_id.localeCompare(b.lesson_id))
    return json({ progress })
  } catch (error) {
    return handleError(error)
  }
}