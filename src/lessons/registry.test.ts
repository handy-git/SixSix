import { describe, expect, it } from 'vitest'
import { listLessonIds, loadAllLessons } from './registry'

function compareIds(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0
}

describe('字包自动注册与排序', () => {
  it('每个目录都能加载，目录名与 content.id 一致', async () => {
    const lessons = await loadAllLessons()
    expect(lessons.map((lesson) => lesson.content.id).sort(compareIds)).toEqual(listLessonIds())
  })

  it('按字包自带 order 排序，未设置 order 的按 id 排在最后', async () => {
    const lessons = await loadAllLessons()
    const expected = [...lessons].sort((a, b) => {
      const aRank = a.order ?? Number.MAX_SAFE_INTEGER
      const bRank = b.order ?? Number.MAX_SAFE_INTEGER
      return aRank - bRank || compareIds(a.content.id, b.content.id)
    })
    expect(lessons.map((lesson) => lesson.content.id)).toEqual(expected.map((lesson) => lesson.content.id))
  })
})