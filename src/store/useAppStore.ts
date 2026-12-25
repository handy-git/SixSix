import { create } from 'zustand'
import type { LoadedLesson } from '@/content/types'
import { contentRepository } from '@/content/ContentRepository'
import { progressStore, type LessonProgress } from '@/progress/progressStore'
import { narrator, sfx } from '@/audio'

export type AppScreen = 'home' | 'map' | 'lesson'

const SOUND_KEY = 'sixsix.sound.v1'

function readSoundEnabled(): boolean {
  try {
    return localStorage.getItem(SOUND_KEY) !== 'off'
  } catch {
    return true
  }
}

interface AppState {
  status: 'booting' | 'error' | 'ready'
  error: string | null
  screen: AppScreen
  /** 课程目录里的全部真实课时（按目录顺序，地图按它从左到右排开） */
  lessons: LoadedLesson[]
  /** 正在上的课 */
  lesson: LoadedLesson | null
  progress: Record<string, LessonProgress>
  soundEnabled: boolean
  init(): Promise<void>
  setSoundEnabled(enabled: boolean): void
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

  init: async () => {
    try {
      const curriculum = await contentRepository.curriculum()
      if (curriculum.lessons.length === 0) throw new Error('curriculum.json 里没有任何课时')
      const lessons = await Promise.all(curriculum.lessons.map((id) => contentRepository.lesson(id)))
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

  resetProgress: () => {
    progressStore.clear()
    set({ progress: {} })
  },

  openMap: () => set({ screen: 'map' }),

  goHome: () => set({ screen: 'home' }),

  openLesson: async (id) => {
    try {
      const lesson = await contentRepository.lesson(id)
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
