import { create } from 'zustand'
import type { Curriculum, HanziStrokeData, LoadedLesson } from '@/content/types'
import { contentRepository } from '@/content/ContentRepository'
import { progressStore, type LessonProgress } from '@/progress/progressStore'

export type AppScreen = 'home' | 'lesson'

interface AppState {
  /** booting → ready；内容读不出来时是 error */
  status: 'booting' | 'error' | 'ready'
  error: string | null
  /** WebGL 画布已经画出第一帧 */
  sceneReady: boolean
  screen: AppScreen
  curriculum: Curriculum | null
  /** 地图上下一课 */
  nextLesson: LoadedLesson | null
  /** 正在上的课 */
  lesson: LoadedLesson | null
  /** 已加载的笔画数据，按字索引（目标字和干扰字） */
  hanzi: Record<string, HanziStrokeData>
  progress: Record<string, LessonProgress>
  /** HUD 上下沿占住的高度（含安全区，CSS 像素），3D 场景据此避开 */
  insetTop: number
  insetBottom: number
  init(): Promise<void>
  markSceneReady(): void
  setInset(edge: 'top' | 'bottom', px: number): void
  openLesson(id: string): Promise<void>
  finishLesson(id: string, stars: number): void
  goHome(): void
}

/** 目标字和练习环节的干扰字都要有笔画数据，进课前一次备齐 */
async function loadHanzi(lesson: LoadedLesson): Promise<Record<string, HanziStrokeData>> {
  const chars = [...new Set([lesson.content.char, ...lesson.content.practice.distractors])]
  const entries = await Promise.all(
    chars.map(async (char) => [char, await contentRepository.hanzi(char)] as const),
  )
  return Object.fromEntries(entries)
}

export const useAppStore = create<AppState>()((set, get) => ({
  status: 'booting',
  error: null,
  sceneReady: false,
  screen: 'home',
  curriculum: null,
  nextLesson: null,
  lesson: null,
  hanzi: {},
  progress: progressStore.all(),
  insetTop: 0,
  insetBottom: 0,

  init: async () => {
    try {
      const curriculum = await contentRepository.curriculum()
      const firstId = curriculum.lessons.find((id) => !get().progress[id]) ?? curriculum.lessons[0]
      if (firstId === undefined) throw new Error('curriculum.json 里没有任何课时')
      const lesson = await contentRepository.lesson(firstId)
      set({ curriculum, nextLesson: lesson, hanzi: await loadHanzi(lesson), status: 'ready' })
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
    set({ progress: progressStore.all(), screen: 'home' })
  },

  goHome: () => set({ screen: 'home' }),
}))
