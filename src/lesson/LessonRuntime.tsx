import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react'
import { useSyncExternalStore } from 'react'
import { narrator, playEffects } from '@/audio'
import { LessonSession, type Stage, type StageAction, type StageEffect } from '@/engine'
import type { LessonPackage } from '@/lessons/types'
import { useAppStore } from '@/store/useAppStore'

/**
 * 驱动一节课真正跑起来：每帧调用引擎的 update，把引擎吐出的旁白/音效播出去。
 * 界面只通过它发动作，不直接碰引擎。
 */
export class LessonDriver {
  private frame = 0
  private running = false
  private lastSpeech: string | null = null

  constructor(readonly session: LessonSession) {}

  start(): void {
    this.lastSpeech = null
    this.play(this.session.start(performance.now()))
    if (!this.running) {
      this.running = true
      this.loop()
    }
  }

  dispatch = (action: StageAction): void => {
    if (!this.running) return
    this.play(this.session.dispatch(action, performance.now()))
  }

  /** 把最近一句旁白再读一遍 */
  replayVoice = (): void => {
    if (this.lastSpeech) narrator.say(this.lastSpeech, this.speechEnded)
  }

  /** 管理员跳关：直接跳到第 index 个环节（0=玩 … 4=说） */
  jumpToStage = (index: number): void => {
    if (!this.running) return
    this.play(this.session.jumpTo(index, performance.now()))
  }

  dispose(): void {
    this.running = false
    cancelAnimationFrame(this.frame)
    narrator.stop()
    this.session.dispose()
  }

  private loop = (): void => {
    if (!this.running) return
    this.play(this.session.update(performance.now()))
    this.frame = requestAnimationFrame(this.loop)
  }

  private speechEnded = (): void => {
    if (this.running) this.play(this.session.dispatch({ type: 'speechEnd' }, performance.now()))
  }

  private play(effects: StageEffect[]): void {
    for (const effect of effects) {
      if (effect.kind === 'say') this.lastSpeech = effect.text
    }
    playEffects(effects, this.speechEnded)
  }
}

export interface LessonRuntime {
  driver: LessonDriver
  lesson: LessonPackage
}

const LessonContext = createContext<LessonRuntime | null>(null)

export function LessonRuntimeProvider({ children }: { children: ReactNode }) {
  const lesson = useAppStore((state) => state.lesson)
  const runtime = useMemo<LessonRuntime | null>(() => {
    if (!lesson) return null
    const session = new LessonSession(lesson, {
      onFinished: (stars) => useAppStore.getState().finishLesson(lesson.content.id, stars),
    })
    return { driver: new LessonDriver(session), lesson }
  }, [lesson])

  useEffect(() => {
    if (!runtime) return
    runtime.driver.start()
    return () => runtime.driver.dispose()
  }, [runtime])

  if (!runtime) return null
  return <LessonContext.Provider value={runtime}>{children}</LessonContext.Provider>
}

export function useLessonRuntime(): LessonRuntime {
  const runtime = useContext(LessonContext)
  if (!runtime) throw new Error('useLessonRuntime 只能在上课时使用')
  return runtime
}

export function useLessonSnapshot() {
  const { driver } = useLessonRuntime()
  return useSyncExternalStore(driver.session.subscribe, driver.session.getSnapshot)
}

/** 引擎里的环节对外是 Stage<unknown>，各环节的画面在这里拿回自己的状态类型 */
export function asStage<S>(stage: Stage<unknown>): Stage<S> {
  return stage as unknown as Stage<S>
}

/** 只订阅环节状态里用到的字段，别的字段变了不会重渲染 */
export function useStageValue<S, V>(stage: Stage<S>, selector: (state: S) => V): V {
  return useSyncExternalStore(
    stage.subscribe,
    () => selector(stage.getState()),
    () => selector(stage.getState()),
  )
}
