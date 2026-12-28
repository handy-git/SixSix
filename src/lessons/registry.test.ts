import { describe, expect, it } from 'vitest'
import { LESSON_ORDER } from './order'
import { listLessonIds, loadAllLessons } from './registry'

describe('字包顺序表 LESSON_ORDER', () => {
  it('没有重复，且每个 id 都是真实存在的字包', () => {
    expect(new Set(LESSON_ORDER).size).toBe(LESSON_ORDER.length)
    const ids = listLessonIds()
    for (const id of LESSON_ORDER) {
      expect(ids).toContain(id)
    }
  })

  it('loadAllLessons 按 LESSON_ORDER 排序，未登记的字包排在最后', async () => {
    const lessons = await loadAllLessons()
    const allIds = lessons.map((lesson) => lesson.content.id)
    const listed = LESSON_ORDER.filter((id) => allIds.includes(id))
    const rest = allIds.filter((id) => !LESSON_ORDER.includes(id))
    expect(allIds).toEqual([...listed, ...rest])
    expect(rest).toEqual([...rest].sort())
  })
})
