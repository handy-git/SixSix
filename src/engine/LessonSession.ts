import type { LoadedLesson, StageType } from '@/content/types'
import { LearnStage, PlayStage, PracticeStage, ResultStage, SpeakStage, WriteStage } from './stages'
import type { Stage, StageAction, StageEffect } from './types'

export interface LessonSnapshot {
  /** 当前环节序号，从 0 开始 */
  index: number
  total: number
  /** 五步学习进度位置；进入结算页时等于 stepTotal */
  stepIndex: number
  /** 五步学习步骤数，不包含 result */
  stepTotal: number
  stage: Stage<unknown>
  finished: boolean
}

export interface LessonSessionOptions {
  /** 最后一个环节点了“下一步”时触发，带本课星星数 */
  onFinished?: (stars: number) => void
  random?: () => number
}

/** 结算时的星星取各计分环节的平均值 */
function overallStars(score: Partial<Record<StageType, number>>): number {
  const values = Object.values(score).filter((v): v is number => typeof v === 'number')
  if (values.length === 0) return 0
  return Math.round(values.reduce((sum, v) => sum + v, 0) / values.length)
}

/**
 * 按课时内容里登记的环节顺序依次执行。
 * 时间一律由调用方传入（now 毫秒），所以测试里可以精确控制。
 */
export class LessonSession {
  private snapshot: LessonSnapshot
  private listeners = new Set<() => void>()
  private score: Partial<Record<StageType, number>> = {}
  private readonly stepTotal: number

  constructor(
    private readonly lesson: LoadedLesson,
    private readonly options: LessonSessionOptions = {},
  ) {
    this.stepTotal = lesson.content.stages.filter((type) => type !== 'result').length
    this.snapshot = {
      index: 0,
      total: lesson.content.stages.length,
      stepIndex: 0,
      stepTotal: this.stepTotal,
      stage: undefined as unknown as Stage<unknown>,
      finished: false,
    }
    this.reset()
  }

  getSnapshot = (): LessonSnapshot => this.snapshot

  subscribe = (fn: () => void): (() => void) => {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }

  /** 开始（或重新开始）上课 */
  start(now: number): StageEffect[] {
    this.reset()
    return this.enterCurrent(now)
  }

  /** 每帧调用：驱动当前环节的计时，并在自动推进的环节到点后切到下一环节 */
  update(now: number): StageEffect[] {
    if (this.snapshot.finished) return []
    const { stage } = this.snapshot
    const effects = stage.update(now)
    const delay = stage.autoAdvanceDelayMs()
    if (delay === null || !stage.isDone()) {
      this.doneAt = null
      return effects
    }
    if (this.doneAt === null) {
      this.doneAt = now
      return effects
    }
    return now - this.doneAt >= delay ? [...effects, ...this.leaveCurrent(now)] : effects
  }

  /** 管理员跳关：直接进入指定的环节（index 为 stages 下标），跳过的环节不计分 */
  jumpTo(index: number, now: number): StageEffect[] {
    if (!Number.isInteger(index) || index < 0 || index >= this.snapshot.total) return []
    if (!this.snapshot.finished && index === this.snapshot.index) return []
    this.doneAt = null
    this.snapshot = {
      ...this.snapshot,
      index,
      stepIndex: Math.min(index, this.stepTotal),
      stage: this.createStage(index),
      finished: false,
    }
    return this.enterCurrent(now)
  }

  dispatch(action: StageAction, now: number): StageEffect[] {
    if (this.snapshot.finished) return []
    switch (action.type) {
      case 'next':
        return this.snapshot.stage.isDone() ? this.leaveCurrent(now) : []
      case 'replay':
        this.reset()
        return this.enterCurrent(now)
      default:
        return this.snapshot.stage.dispatch(action, now)
    }
  }

  dispose(): void {
    this.listeners.clear()
  }

  private doneAt: number | null = null

  /** 离开当前环节：记分，然后进入下一环节或结束 */
  private leaveCurrent(now: number): StageEffect[] {
    const current = this.snapshot.stage
    const stars = current.stars()
    if (stars !== null) this.score[current.type] = stars
    if (this.snapshot.index + 1 >= this.snapshot.total) {
      const stars = overallStars(this.score)
      this.snapshot = { ...this.snapshot, finished: true }
      this.emit()
      this.options.onFinished?.(stars)
      return []
    }
    this.snapshot = {
      ...this.snapshot,
      index: this.snapshot.index + 1,
      stepIndex: Math.min(this.snapshot.index + 1, this.stepTotal),
      stage: this.createStage(this.snapshot.index + 1),
    }
    return this.enterCurrent(now)
  }

  private enterCurrent(now: number): StageEffect[] {
    const effects = this.snapshot.stage.enter(now)
    this.doneAt = null
    this.emit()
    return effects
  }

  private reset(): void {
    this.score = {}
    this.doneAt = null
    this.snapshot = {
      index: 0,
      total: this.lesson.content.stages.length,
      stepIndex: 0,
      stepTotal: this.stepTotal,
      stage: this.createStage(0),
      finished: false,
    }
    this.emit()
  }

  private createStage(index: number): Stage<unknown> {
    const type = this.lesson.content.stages[index]
    if (type === undefined) throw new Error(`课时 ${this.lesson.content.id} 没有第 ${index + 1} 个环节`)
    switch (type) {
      case 'play':
        return new PlayStage(this.lesson)
      case 'learn':
        return new LearnStage(this.lesson)
      case 'practice':
        return new PracticeStage(this.lesson, this.options.random)
      case 'write':
        return new WriteStage(this.lesson)
      case 'speak':
        return new SpeakStage(this.lesson)
      case 'result':
        return new ResultStage(this.lesson, overallStars(this.score))
    }
  }

  private emit(): void {
    this.listeners.forEach((fn) => fn())
  }
}
