import { create } from 'zustand'
import type { LessonPackage } from '@/lessons/types'
import { loadAllLessons, loadLesson } from '@/lessons/registry'
import { progressStore, type LessonProgress } from '@/progress/progressStore'
import * as cloud from '@/progress/cloudSync'
import { narrator, sfx } from '@/audio'

export type AppScreen = 'home' | 'map' | 'lesson'
export type CloudStatus = 'idle' | 'connecting' | 'ready' | 'offline'

export interface AccountSyncOutcome {
  username: string
  synced: boolean
  warning?: string
}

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
  /** 云同步连接状态；offline 时进度仍正常存在本机 */
  cloudStatus: CloudStatus
  /** 已登录的账号名；null 表示未登录、进度只存本机 */
  cloudUsername: string | null
  init(): Promise<void>
  setSoundEnabled(enabled: boolean): void
  setAdminJump(enabled: boolean): void
  resetProgress(): void
  openMap(): void
  goHome(): void
  openLesson(id: string): Promise<void>
  finishLesson(id: string, stars: number): void
  syncCloud(): Promise<void>
  registerCloud(username: string, password: string): Promise<AccountSyncOutcome>
  loginCloud(username: string, password: string): Promise<AccountSyncOutcome>
  logoutCloud(): Promise<void>
}

const initialSound = readSoundEnabled()
const initialSession = cloud.readCloudSession()
sfx.setEnabled(initialSound)
narrator.setEnabled(initialSound)

/** 每次重置/切换账号递增，防止旧的异步同步结果覆盖新状态 */
let progressEpoch = 0
let syncRequestEpoch = 0

function isTransportError(error: unknown): boolean {
  return error instanceof cloud.CloudError && (error.kind === 'network' || error.kind === 'invalid-response')
}

export const useAppStore = create<AppState>()((set, get) => ({
  status: 'booting',
  error: null,
  screen: 'home',
  lessons: [],
  lesson: null,
  progress: progressStore.all(),
  soundEnabled: initialSound,
  adminJump: readAdminJump(),
  cloudStatus: 'idle',
  cloudUsername: initialSession?.username ?? null,

  init: async () => {
    try {
      const lessons = await loadAllLessons()
      if (lessons.length === 0) throw new Error('src/lessons/ 里还没有字包')
      set({ lessons, status: 'ready' })
      void get().syncCloud()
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
    progressEpoch += 1
    progressStore.clear()
    set({ progress: {} })
    const epoch = progressEpoch
    void (async () => {
      try {
        await cloud.resetCloudProgress()
        if (epoch !== progressEpoch) return
        await get().syncCloud()
      } catch (error) {
        if (epoch !== progressEpoch) return
        if (isTransportError(error)) set({ cloudStatus: 'offline' })
        const session = cloud.readCloudSession()
        set({ cloudUsername: session?.username ?? null })
      }
    })()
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
    void get().syncCloud()
  },

  syncCloud: async () => {
    const epoch = progressEpoch
    const syncEpoch = ++syncRequestEpoch
    if (!cloud.readCloudSession()) {
      if (syncEpoch !== syncRequestEpoch) return
      set({ cloudStatus: 'idle', cloudUsername: null })
      return
    }
    set({ cloudStatus: 'connecting' })
    try {
      const progress = await cloud.syncCloudProgress()
      if (epoch !== progressEpoch || syncEpoch !== syncRequestEpoch) return
      set({
        progress,
        cloudStatus: 'ready',
        cloudUsername: cloud.readCloudSession()?.username ?? null,
      })
    } catch {
      if (epoch !== progressEpoch || syncEpoch !== syncRequestEpoch) return
      const session = cloud.readCloudSession()
      set({ cloudStatus: 'offline', cloudUsername: session?.username ?? null })
    }
  },

  registerCloud: async (username, password) => {
    const epoch = progressEpoch
    try {
      const result = await cloud.registerCloudAccount(username, password)
      if (epoch === progressEpoch) {
        set({
          progress: result.progress,
          cloudUsername: result.username,
          cloudStatus: result.synced ? 'ready' : 'offline',
        })
      }
      return { username: result.username, synced: result.synced, warning: result.warning }
    } catch (error) {
      if (isTransportError(error)) set({ cloudStatus: 'offline' })
      throw error
    }
  },

  loginCloud: async (username, password) => {
    const epoch = progressEpoch
    try {
      const result = await cloud.loginCloudAccount(username, password)
      if (epoch === progressEpoch) {
        set({
          progress: result.progress,
          cloudUsername: result.username,
          cloudStatus: result.synced ? 'ready' : 'offline',
        })
      }
      return { username: result.username, synced: result.synced, warning: result.warning }
    } catch (error) {
      if (isTransportError(error)) set({ cloudStatus: 'offline' })
      throw error
    }
  },

  logoutCloud: async () => {
    progressEpoch += 1
    cloud.clearCloudSession()
    set({ cloudStatus: 'idle', cloudUsername: null })
  },
}))

// 开发环境方便验收脚本检查状态
if (import.meta.env.DEV && typeof window !== 'undefined') {
  Object.assign(window, { __appStore: useAppStore })
}
