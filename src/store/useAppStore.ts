import { create } from 'zustand'
import type { Curriculum, HanziStrokeData, LoadedLesson } from '@/content/types'
import { contentRepository } from '@/content/ContentRepository'
import { progressStore, type LessonProgress } from '@/progress/progressStore'
import { narrator, sfx } from '@/audio'
import { DEFAULT_CHARACTER_ID } from '@/three/characters'

export type AppScreen = 'home' | 'map' | 'lesson'

const CHARACTER_KEY = 'sixsix.character.v1'
const SOUND_KEY = 'sixsix.sound.v1'

function readCharacterId(): string {
  try {
    return localStorage.getItem(CHARACTER_KEY) || DEFAULT_CHARACTER_ID
  } catch {
    return DEFAULT_CHARACTER_ID
  }
}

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
  sceneReady: boolean
  screen: AppScreen
  curriculum: Curriculum | null
  /** 课程目录里的全部真实课时（按目录顺序，地图按它向左到右排开） */
  lessons: LoadedLesson[]
  /** 地图上下一课 */
  nextLesson: LoadedLesson | null
  /** 正在上的课 */
  lesson: LoadedLesson | null
  hanzi: Record<string, HanziStrokeData>
  progress: Record<string, LessonProgress>
  /** 当前选中的角色（开源模型，可在设置里切换） */
  characterId: string
  soundEnabled: boolean
  /** 关卡详情当前选中的格子下标（含锁定占位格） */
  mapIndex: number
  insetTop: number
  insetBottom: number
  init(): Promise<void>
  markSceneReady(): void
  setInset(edge: 'top' | 'bottom', px: number): void
  setMapIndex(index: number): void
  setCharacter(id: string): void
  setSoundEnabled(enabled: boolean): void
  resetProgress(): void
  openMap(): void
  goHome(): void
  openLesson(id: string): Promise<void>
  finishLesson(id: string, stars: number): void
}

async function loadHanzi(lesson: LoadedLesson): Promise<Record<string, HanziStrokeData>> {
  const chars = [...new Set([lesson.content.char, ...lesson.content.practice.distractors])]
  const entries = await Promise.all(
    chars.map(async (char) => [char, await contentRepository.hanzi(char)] as const),
  )
  return Object.fromEntries(entries)
}

const initialSound = readSoundEnabled()
sfx.setEnabled(initialSound)
narrator.setEnabled(initialSound)

export const useAppStore = create<AppState>()((set, get) => ({
  status: 'booting',
  error: null,
  sceneReady: false,
  screen: 'home',
  curriculum: null,
  lessons: [],
  nextLesson: null,
  lesson: null,
  hanzi: {},
  progress: progressStore.all(),
  characterId: readCharacterId(),
  soundEnabled: initialSound,
  mapIndex: 0,
  insetTop: 0,
  insetBottom: 0,

  init: async () => {
    try {
      const curriculum = await contentRepository.curriculum()
      if (curriculum.lessons.length === 0) throw new Error('curriculum.json 里没有任何课时')
      const lessons = await Promise.all(curriculum.lessons.map((id) => contentRepository.lesson(id)))
      const firstId = curriculum.lessons.find((id) => !get().progress[id]) ?? curriculum.lessons[0]!
      const firstLesson = lessons.find((l) => l.content.id === firstId) ?? lessons[0]!
      const hanziEntries = await Promise.all(lessons.map(async (l) => loadHanzi(l)))
      const hanzi = Object.assign({}, ...hanziEntries) as Record<string, HanziStrokeData>
      set({ curriculum, lessons, nextLesson: firstLesson, hanzi, status: 'ready' })
    } catch (error) {
      set({ status: 'error', error: error instanceof Error ? error.message : String(error) })
    }
  },

  markSceneReady: () => set({ sceneReady: true }),

  setInset: (edge, px) => {
    const key = edge === 'top' ? 'insetTop' : 'insetBottom'
    if (get()[key] === px) return
    set({ [key]: px } as Partial<AppState>)
  },

  setCharacter: (id) => {
    set({ characterId: id })
    try {
      localStorage.setItem(CHARACTER_KEY, id)
    } catch {
      // 存储不可用时本次会话仍然生效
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

  setMapIndex: (index) => set({ mapIndex: Math.max(0, index) }),

  openMap: () => set({ screen: 'map' }),

  goHome: () => set({ screen: 'home' }),

  openLesson: async (id) => {
    try {
      const lesson = await contentRepository.lesson(id)
      set({ lesson, hanzi: await loadHanzi(lesson), screen: 'lesson' })
    } catch (error) {
      set({ status: 'error', error: error instanceof Error ? error.message : String(error) })
    }
  },

  finishLesson: (id, stars) => {
    progressStore.record(id, stars)
    set({ progress: progressStore.all(), screen: 'map' })
  },
}))

// 开发环境方便验收脚本注入测试课程节点验证跳格逻辑
if (import.meta.env.DEV && typeof window !== 'undefined') {
  Object.assign(window, { __appStore: useAppStore })
}
