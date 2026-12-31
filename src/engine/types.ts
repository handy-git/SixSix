import type { StageType } from '@/content/types'

/** 界面发给引擎的用户动作 */
export type StageAction =
  | { type: 'next' }
  | { type: 'replay' }
  | { type: 'playStep' }
  | { type: 'learnWritingDone' }
  | { type: 'learnDrop'; slot: number; char: string }
  | { type: 'writerMistake' }
  | { type: 'writerStrokeDone'; remaining: number }
  | { type: 'hint' }
  | { type: 'choose'; index: number }
  | { type: 'practiceSelect'; round: number }
  | { type: 'speakStart' }
  | { type: 'speakSelect'; level: number }
  | { type: 'speakResult'; matched: boolean; transcript?: string }
  | { type: 'speakFallback' }
  | { type: 'speechEnd' }

export type SfxName = 'tap' | 'pop' | 'correct' | 'wrong' | 'strokeDone' | 'fanfare' | 'drip'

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

export const TIMING = {
  /** 玩：收尾语音读完后，留出一段时间让孩子看清“今天认识的字”再进入认字 */
  playAdvanceMs: 2200,
  /** 认：写字动画的兜底时长（场景没回调 learnWritingDone 时也在这么久之后进入句子） */
  learnWritingMs: 5200,
  /** 认：整句展示的最短时长（还要等整句语音真正读完） */
  learnSentenceMs: 1600,
  /** 认：字块从句子飞散到四周的动画时长 */
  learnScatterMs: 700,
  /** 认：完成语音读完后停留多久再进入练 */
  learnAdvanceMs: 1200,
  /** 写：写完的语音读完后停留多久进入说 */
  writeAdvanceMs: 1600,
  writeIdleHintMs: 5000,
  /** 练：答对语音读完且至少展示这么久，才切下一题 */
  chooseRoundMs: 900,
  /** 练：全部完成后停留多久进入写 */
  chooseAdvanceMs: 700,
  wrongResetMs: 700,
  speakAdvanceMs: 1300,
} as const
