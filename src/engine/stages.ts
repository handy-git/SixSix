import type { LoadedLesson } from '@/content/types'
import {
  StateHolder,
  TIMING,
  TRACE_OPTIONS,
  estimateSpeechMs,
  starsForMistakes,
  type Stage,
  type StageAction,
  type StageEffect,
} from './types'
import { TraceLogic } from './TraceLogic'

/** 序数：1 → “第一” */
const ORDINALS = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十']

export function ordinal(n: number): string {
  return `第${ORDINALS[n - 1] ?? n}`
}

function shuffle<T>(items: T[], random: () => number): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

// ---------------------------------------------------------------- 玩

export interface PlayState {
  /** 已经点出来的笔画数 */
  taps: number
  /** 需要点出来的总笔画数 */
  total: number
  done: boolean
  /** 每次点击 +1，画面用来触发笔画弹出 */
  tapTick: number
}

export class PlayStage extends StateHolder<PlayState> implements Stage<PlayState> {
  readonly type = 'play' as const

  constructor(private readonly lesson: LoadedLesson) {
    super({ taps: 0, total: lesson.hanzi.strokes.length, done: false, tapTick: 0 })
  }

  enter(): StageEffect[] {
    this.set({ taps: 0, done: false, tapTick: 0 })
    return [{ kind: 'say', text: this.lesson.content.play.speech }]
  }

  update(): StageEffect[] {
    return []
  }

  dispatch(action: StageAction): StageEffect[] {
    if (action.type !== 'playTap' || this.state.done) return []
    const taps = Math.min(this.state.total, this.state.taps + 1)
    const done = taps >= this.state.total
    this.set({ taps, done, tapTick: this.state.tapTick + 1 })
    return [{ kind: 'sfx', name: done ? 'strokeDone' : 'pop' }]
  }

  isDone(): boolean {
    return this.state.done
  }

  stars(): number | null {
    return null
  }

  autoAdvanceDelayMs(): number | null {
    return TIMING.playAdvanceMs
  }
}

// ---------------------------------------------------------------- 认

export interface LearnState {
  /** assembling 笔画依次飞入 → talking 朗读中 → ready 可以点下一步 */
  phase: 'assembling' | 'talking' | 'ready'
  /** 每次开始朗读 +1，界面用它重新触发打字机 */
  speechTick: number
}

export class LearnStage extends StateHolder<LearnState> implements Stage<LearnState> {
  readonly type = 'learn' as const
  private enteredAt = 0
  private talkingAt = 0
  private readonly speechMs: number

  constructor(
    private readonly lesson: LoadedLesson,
    private readonly assembleMs: number = TIMING.introAssembleMs,
  ) {
    super({ phase: 'assembling', speechTick: 0 })
    this.speechMs = estimateSpeechMs(lesson.content.learn.speech)
  }

  enter(now: number): StageEffect[] {
    this.enteredAt = now
    this.set({ phase: 'assembling' })
    return []
  }

  update(now: number): StageEffect[] {
    const { phase } = this.state
    if (phase === 'assembling' && now - this.enteredAt >= this.assembleMs) {
      this.talkingAt = now
      this.set({ phase: 'talking', speechTick: this.state.speechTick + 1 })
      return [{ kind: 'say', text: this.lesson.content.learn.speech }]
    }
    // 没有语音引擎时靠超时兜底推进
    if (phase === 'talking' && now - this.talkingAt >= this.speechMs + 800) {
      this.set({ phase: 'ready' })
    }
    return []
  }

  dispatch(action: StageAction): StageEffect[] {
    if (action.type === 'speechEnd' && this.state.phase === 'talking') {
      this.set({ phase: 'ready' })
    }
    return []
  }

  isDone(): boolean {
    return this.state.phase === 'ready'
  }

  stars(): number | null {
    return null
  }

  autoAdvanceDelayMs(): number | null {
    return null
  }
}

// ---------------------------------------------------------------- 写

export interface WriteState {
  /** 当前要写的笔画序号；全部写完后等于 strokeCount */
  strokeIndex: number
  strokeCount: number
  /** 当前笔画进度 0..1 */
  progress: number
  completed: number
  tracing: boolean
  mistakes: number
  done: boolean
  /** 每次写完一笔 +1 */
  strokeDoneTick: number
  /** 每次起笔位置错 +1 */
  wrongTick: number
  /** 每次该演示笔顺 +1（久不动或点了提示） */
  hintTick: number
}

export interface WriteStageOptions {
  tolerance?: number
  endTolerance?: number
  startTolerance?: number
  idleHintMs?: number
}

export class WriteStage extends StateHolder<WriteState> implements Stage<WriteState> {
  readonly type = 'write' as const
  private readonly logic: TraceLogic
  private readonly names: string[]
  private readonly idleHintMs: number
  private lastInteraction = 0

  constructor(lesson: LoadedLesson, writeOptions: WriteStageOptions = {}) {
    super({
      strokeIndex: 0,
      strokeCount: lesson.hanzi.strokes.length,
      progress: 0,
      completed: 0,
      tracing: false,
      mistakes: 0,
      done: false,
      strokeDoneTick: 0,
      wrongTick: 0,
      hintTick: 0,
    })
    this.logic = new TraceLogic(lesson.hanzi.medians, {
      tolerance: writeOptions.tolerance ?? TRACE_OPTIONS.tolerance,
      endTolerance: writeOptions.endTolerance ?? TRACE_OPTIONS.endTolerance,
      startTolerance: writeOptions.startTolerance ?? TRACE_OPTIONS.startTolerance,
    })
    this.idleHintMs = writeOptions.idleHintMs ?? TRACE_OPTIONS.idleHintMs
    this.names = lesson.content.write.strokeNames ?? []
  }

  enter(now: number): StageEffect[] {
    this.lastInteraction = now
    return this.strokeAnnouncement(0)
  }

  update(now: number): StageEffect[] {
    if (!this.state.done && !this.state.tracing && now - this.lastInteraction >= this.idleHintMs) {
      this.lastInteraction = now
      this.set({ hintTick: this.state.hintTick + 1 })
    }
    return []
  }

  dispatch(action: StageAction, now: number): StageEffect[] {
    const effects: StageEffect[] = []
    if (
      action.type === 'traceStart' ||
      action.type === 'traceMove' ||
      action.type === 'traceEnd' ||
      action.type === 'writerMistake' ||
      action.type === 'writerStrokeDone'
    ) {
      this.lastInteraction = now
    }

    switch (action.type) {
      case 'writerMistake': {
        if (this.state.done) break
        this.set({ mistakes: this.state.mistakes + 1, wrongTick: this.state.wrongTick + 1 })
        effects.push({ kind: 'sfx', name: 'wrong' })
        break
      }
      case 'writerStrokeDone': {
        if (this.state.done) break
        const finished = action.remaining <= 0
        const nextIndex = Math.min(this.state.strokeCount, this.state.strokeCount - Math.max(0, action.remaining))
        const doneEffects: StageEffect[] = [{ kind: 'sfx', name: 'strokeDone' }]
        if (finished) {
          doneEffects.push({ kind: 'say', text: '全都写对啦' })
        } else {
          doneEffects.push(...this.strokeAnnouncement(nextIndex))
        }
        this.set({
          strokeIndex: finished ? this.state.strokeCount : nextIndex,
          progress: finished ? 1 : 0,
          completed: this.state.completed + 1,
          tracing: false,
          done: finished,
          strokeDoneTick: this.state.strokeDoneTick + 1,
        })
        return doneEffects
      }
      case 'traceStart': {
        const result = this.logic.begin(action.point)
        if (result === 'wrong-start') {
          this.set({ wrongTick: this.state.wrongTick + 1, mistakes: this.logic.mistakes })
          effects.push({ kind: 'sfx', name: 'wrong' })
        } else if (result === 'finished') {
          effects.push(...this.strokeCompleted())
        } else {
          this.set({ tracing: true })
        }
        break
      }
      case 'traceMove': {
        if (!this.state.tracing) break
        const completed = this.logic.moveTo(action.point)
        this.set({ progress: this.logic.progress })
        if (completed) effects.push(...this.strokeCompleted())
        break
      }
      case 'traceEnd': {
        this.logic.end()
        this.set({ tracing: false, progress: this.logic.progress })
        break
      }
      case 'hint': {
        this.set({ hintTick: this.state.hintTick + 1 })
        break
      }
      default:
        break
    }
    return effects
  }

  isDone(): boolean {
    return this.state.done
  }

  stars(): number | null {
    return starsForMistakes(this.state.mistakes)
  }

  autoAdvanceDelayMs(): number | null {
    return TIMING.traceAdvanceMs
  }

  /** 第 index 笔的朗读：有笔画名读“第二笔，撇”，没有就不读 */
  private strokeAnnouncement(index: number): StageEffect[] {
    const name = this.names[index]
    return name ? [{ kind: 'say', text: `${ordinal(index + 1)}笔，${name}` }] : []
  }

  private strokeCompleted(): StageEffect[] {
    const finished = this.logic.finished
    const effects: StageEffect[] = [{ kind: 'sfx', name: 'strokeDone' }]
    if (finished) {
      effects.push({ kind: 'say', text: '全都写对啦' })
    } else {
      effects.push(...this.strokeAnnouncement(this.logic.strokeIndex))
    }
    this.set({
      strokeIndex: this.logic.strokeIndex,
      progress: finished ? 1 : 0,
      completed: this.state.completed + 1,
      tracing: false,
      done: finished,
      strokeDoneTick: this.state.strokeDoneTick + 1,
    })
    return effects
  }
}

// ---------------------------------------------------------------- 练

export interface PracticeState {
  round: number
  totalRounds: number
  /** 本轮的选项，顺序已打乱 */
  options: string[]
  /** asking 等待点选 → correct 本轮答对 → done 全部完成 */
  phase: 'asking' | 'correct' | 'done'
  mistakes: number
  /** 每次答对 +1 */
  correctTick: number
  /** 每次点错 +1 */
  wrongTick: number
  /** 刚刚点错的选项序号，抖动结束后清空 */
  wrongIndex: number | null
}

export class PracticeStage extends StateHolder<PracticeState> implements Stage<PracticeState> {
  readonly type = 'practice' as const
  private correctAt = 0
  private wrongAt = 0
  private readonly random: () => number

  constructor(
    private readonly lesson: LoadedLesson,
    random: () => number = Math.random,
  ) {
    super({
      round: 0,
      totalRounds: lesson.content.practice.rounds,
      options: [],
      phase: 'asking',
      mistakes: 0,
      correctTick: 0,
      wrongTick: 0,
      wrongIndex: null,
    })
    this.random = random
  }

  enter(): StageEffect[] {
    this.set(this.buildRound(0))
    return [this.prompt()]
  }

  update(now: number): StageEffect[] {
    const s = this.state
    if (s.wrongIndex !== null && now - this.wrongAt >= TIMING.wrongResetMs) {
      this.set({ wrongIndex: null })
    }
    if (s.phase === 'correct' && now - this.correctAt >= TIMING.chooseRoundMs) {
      if (s.round + 1 >= s.totalRounds) {
        this.set({ phase: 'done' })
      } else {
        this.set(this.buildRound(s.round + 1))
        return [this.prompt()]
      }
    }
    return []
  }

  dispatch(action: StageAction, now: number): StageEffect[] {
    if (action.type !== 'choose' || this.state.phase !== 'asking') return []
    const chosen = this.state.options[action.index]
    if (chosen === undefined) return []
    if (chosen === this.lesson.content.char) {
      this.correctAt = now
      this.set({ phase: 'correct', correctTick: this.state.correctTick + 1 })
      return [{ kind: 'sfx', name: 'correct' }]
    }
    this.wrongAt = now
    this.set({ mistakes: this.state.mistakes + 1, wrongTick: this.state.wrongTick + 1, wrongIndex: action.index })
    return [{ kind: 'sfx', name: 'wrong' }]
  }

  isDone(): boolean {
    return this.state.phase === 'done'
  }

  stars(): number | null {
    return starsForMistakes(this.state.mistakes)
  }

  autoAdvanceDelayMs(): number | null {
    return TIMING.chooseAdvanceMs
  }

  private buildRound(round: number): PracticeState {
    const { char, practice } = this.lesson.content
    const count = Math.min(practice.perRound, practice.distractors.length + 1)
    const picked = shuffle(practice.distractors, this.random).slice(0, count - 1)
    return {
      ...this.state,
      round,
      options: shuffle([char, ...picked], this.random),
      phase: 'asking',
      wrongIndex: null,
    }
  }

  private prompt(): StageEffect {
    return { kind: 'say', text: this.lesson.content.practice.speech }
  }
}

// ---------------------------------------------------------------- 说

export interface SpeakState {
  phase: 'prompt' | 'listening' | 'done'
  /** 识别失败次数 */
  wrongTick: number
  /** 是否通过语音识别完成；兜底完成时为 false */
  matched: boolean
}

export class SpeakStage extends StateHolder<SpeakState> implements Stage<SpeakState> {
  readonly type = 'speak' as const

  constructor(private readonly lesson: LoadedLesson) {
    super({ phase: 'prompt', wrongTick: 0, matched: false })
  }

  enter(): StageEffect[] {
    this.set({ phase: 'prompt', wrongTick: 0, matched: false })
    return [{ kind: 'say', text: this.lesson.content.speak.speech }]
  }

  update(): StageEffect[] {
    return []
  }

  dispatch(action: StageAction): StageEffect[] {
    if (this.state.phase === 'done') return []

    if (action.type === 'speakStart') {
      this.set({ phase: 'listening' })
      return []
    }

    if (action.type === 'speakFallback') {
      this.set({ phase: 'done', matched: false })
      return [{ kind: 'sfx', name: 'pop' }]
    }

    if (action.type !== 'speakResult' || this.state.phase !== 'listening') return []
    if (!action.matched) {
      this.set({ phase: 'prompt', wrongTick: this.state.wrongTick + 1 })
      return [{ kind: 'sfx', name: 'wrong' }]
    }

    this.set({ phase: 'done', matched: true })
    const effects: StageEffect[] = [{ kind: 'sfx', name: 'correct' }]
    const successLine = this.lesson.content.speak.successLine
    if (successLine) effects.push({ kind: 'say', text: successLine })
    return effects
  }

  isDone(): boolean {
    return this.state.phase === 'done'
  }

  stars(): number | null {
    return null
  }

  autoAdvanceDelayMs(): number | null {
    return null
  }
}

// ---------------------------------------------------------------- 结算

export interface ResultState {
  stars: number
}

export class ResultStage extends StateHolder<ResultState> implements Stage<ResultState> {
  readonly type = 'result' as const

  constructor(
    private readonly lesson: LoadedLesson,
    stars: number,
  ) {
    super({ stars })
  }

  enter(): StageEffect[] {
    return [
      { kind: 'sfx', name: 'fanfare' },
      { kind: 'say', text: this.lesson.content.result.speech },
    ]
  }

  update(): StageEffect[] {
    return []
  }

  dispatch(): StageEffect[] {
    return []
  }

  isDone(): boolean {
    return true
  }

  stars(): number | null {
    return null
  }

  autoAdvanceDelayMs(): number | null {
    return null
  }
}
