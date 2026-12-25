import type { StageType } from '@/content/types'

/** 字坐标系里的点（1024 制） */
export type Vec2 = readonly [number, number]

/** 界面发给引擎的用户动作 */
export type StageAction =
  | { type: 'next' }
  | { type: 'replay' }
  | { type: 'playTap' }
  | { type: 'traceStart'; point: Vec2 }
  | { type: 'traceMove'; point: Vec2 }
  | { type: 'traceEnd' }
  | { type: 'writerMistake' }
  | { type: 'writerStrokeDone'; remaining: number }
  | { type: 'hint' }
  | { type: 'choose'; index: number }
  | { type: 'speakStart' }
  | { type: 'speakResult'; matched: boolean; transcript?: string }
  | { type: 'speakFallback' }
  | { type: 'speechEnd' }

export type SfxName = 'tap' | 'pop' | 'correct' | 'wrong' | 'strokeDone' | 'fanfare'

/** 引擎发给外界的旁白/音效请求，由音频层执行 */
export type StageEffect =
  | { kind: 'say'; text: string }
  | { kind: 'sfx'; name: SfxName }

/**
 * 一个学习环节。实现里不碰 DOM 和 three，只维护状态并吐出副作用。
 * 新玩法 = 新增一个 Stage 实现 + 在 content 里登记环节类型。
 */
export interface Stage<S> {
  readonly type: StageType
  getState(): S
  subscribe(fn: () => void): () => void
  enter(now: number): StageEffect[]
  /** 每帧调用，驱动环节内的计时（自动演示、延迟推进） */
  update(now: number): StageEffect[]
  dispatch(action: StageAction, now: number): StageEffect[]
  /** 环节目标是否达成 */
  isDone(): boolean
  /** 本环节换来的星星数，没有计分的环节返回 null */
  stars(): number | null
  /** 达成后多久自动进入下一环节；null 表示等用户点下一步 */
  autoAdvanceDelayMs(): number | null
}

/** 极简的可订阅状态容器 */
export class StateHolder<S> {
  protected state: S
  private listeners = new Set<() => void>()

  constructor(initial: S) {
    this.state = initial
  }

  getState = (): S => this.state

  subscribe = (fn: () => void): (() => void) => {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }

  protected set(patch: Partial<S>): void {
    this.state = { ...this.state, ...patch }
    this.listeners.forEach((fn) => fn())
  }
}

/** 失误越少星星越多 */
export function starsForMistakes(mistakes: number): number {
  if (mistakes <= 1) return 3
  if (mistakes <= 3) return 2
  return 1
}

/** 估算一段旁白读多久；没有语音时用它兜底推进 */
export function estimateSpeechMs(text: string, msPerChar = 280, padMs = 500): number {
  return [...text].length * msPerChar + padMs
}

export const TRACE_OPTIONS = {
  /** 骨架点多远以内算写到了 */
  tolerance: 120,
  /** 收笔点要写到位：离最后一个骨架点多远以内才算写到头 */
  endTolerance: 60,
  /** 起笔点多远以内算起对了 */
  startTolerance: 150,
  /** 多久不动就演示一次笔顺 */
  idleHintMs: 5000,
} as const

export const TIMING = {
  playAdvanceMs: 700,
  introAssembleMs: 1700,
  traceAdvanceMs: 1600,
  chooseRoundMs: 900,
  chooseAdvanceMs: 700,
  wrongResetMs: 700,
} as const
