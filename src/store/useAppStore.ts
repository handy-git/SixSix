import { create } from 'zustand'
import type { LessonPackage } from '@/lessons/types'
import { loadAllLessons, loadLesson } from '@/lessons/registry'
import { progressStore, type LessonProgress } from '@/progress/progressStore'
import { narrator, sfx } from '@/audio'

export type AppScreen = 'home' | 'map' | 'lesson'

const SOUND_KEY = 'sixsix.sound.v1'
const ADMIN_JUMP_KEY = 'sixsix.adminJump.v1'

function readSoundEnabled(): boolean {
  try {
    return localStorage.getItem(SOUND_KEY) !== 'off'
  } catch {
    return true
  }
}

function readAdminJump(): boolean {
  try {
    return localStorage.getItem(ADMIN_JUMP_KEY) === 'on'
  } catch {
    return false
  }
}

interface AppState {
  status: 'booting' | 'error' | 'ready'
  error: string | null
  screen: AppScreen
  /** lessons 下自动发现的全部真实课时（按 order，其次英文 id 排序） */
  lessons: LessonPackage[]
  /** 正在上的课 */
  lesson: LessonPackage | null
  progress: Record<string, LessonProgress>
  soundEnabled: boolean
  /** 管理员跳关（测试用）：开启后点左上角步骤直接跳到对应环节，默认关闭 */
  adminJump: boolean
  init(): Promise<void>
  setSoundEnabled(enabled: boolean): void
  setAdminJump(enabled: boolean): void
  resetProgress(): void
  openMap(): void
  goHome(): void
  openLesson(id: string): Promise<void>
  finishLesson(id: string, stars: number): void
}

const initialSound = readSoundEnabled()
sfx.setEnabled(initialSound)
narrator.setEnabled(initialSound)

export const useAppStore = create<AppState>()((set) => ({
  status: 'booting',
  error: null,
  screen: 'home',
  lessons: [],
  lesson: null,
  progress: progressStore.all(),
  soundEnabled: initialSound,
  adminJump: readAdminJump(),

  init: async () => {
    try {
      const lessons = await loadAllLessons()
      if (lessons.length === 0) throw new Error('src/lessons/ 里还没有字包')
      set({ lessons, status: 'ready' })
    } catch (error) {
      set({ status: 'error', error: error instanceof Error ? error.message : String(error) })
    }
  },

  setSoundEnabled: (enabled) => {
    sfx.setEnabled(enabled)
    narrator.setEnabled(enabled)
    set({ soundEnabled: enabled })
    try {
      localStorage.setItem(SOUND_KEY, enabled ? 'on' : 'off')
    } catch {
      // 忽略存储异常
    }
  },

  setAdminJump: (enabled) => {
    set({ adminJump: enabled })
    try {
      localStorage.setItem(ADMIN_JUMP_KEY, enabled ? 'on' : 'off')
    } catch {
      // 忽略存储异常
    }
  },

  resetProgress: () => {
    progressStore.clear()
    set({ progress: {} })
  },

  openMap: () => set({ screen: 'map' }),

  goHome: () => set({ screen: 'home' }),

  openLesson: async (id) => {
    try {
      const lesson = await loadLesson(id)
      set({ lesson, screen: 'lesson' })
    } catch (error) {
      set({ status: 'error', error: error instanceof Error ? error.message : String(error) })
    }
  },

  finishLesson: (id, stars) => {
    progressStore.record(id, stars)
    set({ progress: progressStore.all(), screen: 'map' })
  },
}))

// 开发环境方便验收脚本检查状态
if (import.meta.env.DEV && typeof window !== 'undefined') {
  Object.assign(window, { __appStore: useAppStore })
}
