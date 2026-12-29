export interface LessonProgress {
  stars: number
  learnedAt: number
}

export interface CloudProgressItem {
  lesson_id: string
  stars: number
}

const KEY = 'sixsix.progress.v1'

function read(): Record<string, LessonProgress> {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}

    const valid: Record<string, LessonProgress> = {}
    for (const [lessonId, item] of Object.entries(parsed)) {
      if (!lessonId || !item || typeof item !== 'object') continue
      const record = item as { stars?: unknown; learnedAt?: unknown }
      if (!Number.isInteger(record.stars) || (record.stars as number) < 1 || (record.stars as number) > 3) continue
      if (!Number.isFinite(record.learnedAt) || (record.learnedAt as number) < 0) continue
      valid[lessonId] = {
        stars: record.stars as number,
        learnedAt: record.learnedAt as number,
      }
    }
    return valid
  } catch {
    return {}
  }
}

function write(data: Record<string, LessonProgress>): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(data))
  } catch {
    // 隐私模式下写不进去，不影响这次使用
  }
}

/** 把本地进度整理成云端格式（只上报 1–3 星的记录） */
export function toCloudProgressItems(progress: Record<string, LessonProgress>): CloudProgressItem[] {
  return Object.entries(progress)
    .filter(([, item]) => Number.isInteger(item?.stars) && item.stars > 0 && item.stars <= 3)
    .map(([lesson_id, item]) => ({ lesson_id, stars: item.stars }))
}

/** 合并云端进度：同一关取较大星星数；不认识的数据直接忽略 */
export function mergeCloudProgress(
  local: Record<string, LessonProgress>,
  remote: unknown,
  now = Date.now(),
): Record<string, LessonProgress> {
  const merged: Record<string, LessonProgress> = { ...local }
  if (!Array.isArray(remote)) return merged
  for (const raw of remote) {
    if (!raw || typeof raw !== 'object') continue
    const { lesson_id: lessonId, stars } = raw as { lesson_id?: unknown; stars?: unknown }
    if (typeof lessonId !== 'string' || !lessonId) continue
    if (!Number.isInteger(stars) || (stars as number) < 1 || (stars as number) > 3) continue
    const previous = merged[lessonId]
    if (!previous) {
      merged[lessonId] = { stars: stars as number, learnedAt: now }
    } else if ((stars as number) > (previous.stars ?? 0)) {
      merged[lessonId] = { ...previous, stars: stars as number }
    }
  }
  return merged
}

/** 学习进度存在 localStorage 里 */
export const progressStore = {
  all(): Record<string, LessonProgress> {
    return read()
  },
  record(id: string, stars: number): void {
    const data = read()
    const previous = data[id]
    data[id] = {
      stars: Math.max(stars, previous?.stars ?? 0),
      learnedAt: Date.now(),
    }
    write(data)
  },
  /** 把云端进度并入本地（只增不减），返回合并后的完整进度 */
  merge(remote: unknown): Record<string, LessonProgress> {
    const merged = mergeCloudProgress(read(), remote)
    write(merged)
    return merged
  },
  toCloudItems(): CloudProgressItem[] {
    return toCloudProgressItems(read())
  },
  clear(): void {
    try {
      localStorage.removeItem(KEY)
    } catch {
      // 忽略本地存储不可用的情况
    }
  },
}
