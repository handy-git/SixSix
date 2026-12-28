import { describe, expect, it } from 'vitest'
import { mergeCloudProgress, progressStore, toCloudProgressItems, type LessonProgress } from './progressStore'

describe('progressStore cloud helpers', () => {
  it('toCloudProgressItems 只导出 1–3 星记录', () => {
    const local: Record<string, LessonProgress> = {
      apple: { stars: 2, learnedAt: 1 },
      water: { stars: 0, learnedAt: 2 },
      broken: { stars: 5, learnedAt: 3 },
    }
    expect(toCloudProgressItems(local)).toEqual([{ lesson_id: 'apple', stars: 2 }])
  })

  it('mergeCloudProgress 同一关取较大星星数并忽略坏数据', () => {
    const local: Record<string, LessonProgress> = {
      apple: { stars: 2, learnedAt: 10 },
      water: { stars: 1, learnedAt: 20 },
    }
    const merged = mergeCloudProgress(
      local,
      [
        { lesson_id: 'apple', stars: 3 },
        { lesson_id: 'water', stars: 1 },
        { lesson_id: 'tree', stars: 2 },
        { lesson_id: 'bad', stars: 9 },
        { lesson_id: '', stars: 2 },
        null,
        'oops',
      ],
      999,
    )
    expect(merged).toEqual({
      apple: { stars: 3, learnedAt: 10 },
      water: { stars: 1, learnedAt: 20 },
      tree: { stars: 2, learnedAt: 999 },
    })
  })

  it('mergeCloudProgress 收到非数组时原样返回本地进度', () => {
    const local = { apple: { stars: 1, learnedAt: 1 } }
    expect(mergeCloudProgress(local, { nope: true })).toEqual(local)
    expect(progressStore.all()).toEqual({})
  })
})