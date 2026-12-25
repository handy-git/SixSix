export interface LessonProgress {
  stars: number
  learnedAt: number
}

const KEY = 'sixsix.progress.v1'

function read(): Record<string, LessonProgress> {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    return typeof parsed === 'object' && parsed !== null ? (parsed as Record<string, LessonProgress>) : {}
  } catch {
    return {}
  }
}

/** 学习进度存在 localStorage 里 */
export const progressStore = {
  all(): Record<string, LessonProgress> {
    return read()
  },
  starsOf(id: string): number {
    return read()[id]?.stars ?? 0
  },
  record(id: string, stars: number): void {
    const data = read()
    const previous = data[id]
    data[id] = {
      stars: Math.max(stars, previous?.stars ?? 0),
      learnedAt: Date.now(),
    }
    try {
      localStorage.setItem(KEY, JSON.stringify(data))
    } catch {
      // 隐私模式下写不进去，不影响这次使用
    }
  },
  clear(): void {
    try {
      localStorage.removeItem(KEY)
    } catch {
      // 忽略本地存储不可用的情况
    }
  },
}
