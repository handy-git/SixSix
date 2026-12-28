import type { LoadedLesson } from '@/content/types'
import {
  StateHolder,
  TIMING,
  estimateSpeechMs,
  starsForMistakes,
  type Stage,
  type StageAction,
  type StageEffect,
} from './types'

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
  /** 已经找到的苹果数 */
  taps: number
  /** 需要找到的苹果总数 */
  total: number
  done: boolean
}

export class PlayStage extends StateHolder<PlayState> implements Stage<PlayState> {
  readonly type = 'play' as const

  constructor(private readonly lesson: LoadedLesson) {
    super({ taps: 0, total: lesson.content.play.apples ?? 3, done: false })
  }

  enter(): StageEffect[] {
    this.set({ taps: 0, done: false })
    return [{ kind: 'say', text: this.lesson.content.play.speech }]
  }

  update(): StageEffect[] {
    return []
  }

  dispatch(action: StageAction): StageEffect[] {
    if (action.type !== 'playTap' || this.state.done) return []
    const { char, play } = this.lesson.content
    const taps = Math.min(this.state.total, this.state.taps + 1)
    const done = taps >= this.state.total
    this.set({ taps, done })
    if (done) {
      // 摘完最后一只是玩环节的小高潮，顺势把「苹」再说一遍
      return [
        { kind: 'sfx', name: 'strokeDone' },
        { kind: 'say', text: play.doneSpeech ?? char },
      ]
    }
    // 每摘一只都读一遍这个字，玩里就建立初步印象
    return [
      { kind: 'sfx', name: 'pop' },
      { kind: 'say', text: char },
    ]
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
  /** assembling 卡片入场 → talking 朗读中 → ready 可以点卡片或自动进入下一步 */
  phase: 'assembling' | 'talking' | 'ready'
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
    super({ phase: 'assembling' })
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
      this.set({ phase: 'talking' })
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
    return TIMING.learnAdvanceMs
  }
}

// ---------------------------------------------------------------- 写

export interface WriteState {
  /** 当前要写的笔画序号；全部写完后等于 strokeCount */
  strokeIndex: number
  strokeCount: number
  completed: number
  mistakes: number
  done: boolean
  /** 每次该演示笔顺 +1（久不动或点了提示） */
  hintTick: number
}

export class WriteStage extends StateHolder<WriteState> implements Stage<WriteState> {
  readonly type = 'write' as const
  private readonly names: string[]
  private lastInteraction = 0

  constructor(private readonly lesson: LoadedLesson) {
    super({
      strokeIndex: 0,
      strokeCount: lesson.hanzi.strokes.length,
      completed: 0,
      mistakes: 0,
      done: false,
      hintTick: 0,
    })
    this.names = lesson.content.write.strokeNames ?? []
  }

  enter(now: number): StageEffect[] {
    this.lastInteraction = now
    const { write } = this.lesson.content
    return [{ kind: 'say', text: write.speech ?? write.line }]
  }

  update(now: number): StageEffect[] {
    if (!this.state.done && now - this.lastInteraction >= TIMING.writeIdleHintMs) {
      this.lastInteraction = now
      this.set({ hintTick: this.state.hintTick + 1 })
    }
    return []
  }

  dispatch(action: StageAction, now: number): StageEffect[] {
    if (action.type === 'writerMistake' || action.type === 'writerStrokeDone') {
      this.lastInteraction = now
    }

    switch (action.type) {
      case 'writerMistake': {
        if (this.state.done) break
        this.set({ mistakes: this.state.mistakes + 1 })
        return [{ kind: 'sfx', name: 'wrong' }]
      }
      case 'writerStrokeDone': {
        if (this.state.done) break
        const finished = action.remaining <= 0
        const nextIndex = Math.min(this.state.strokeCount, this.state.strokeCount - Math.max(0, action.remaining))
        const effects: StageEffect[] = [{ kind: 'sfx', name: 'strokeDone' }]
        if (finished) {
          effects.push({ kind: 'say', text: this.lesson.content.write.doneLine ?? '全都写对啦' })
        } else {
          effects.push(...this.strokeAnnouncement(nextIndex))
        }
        this.set({
          strokeIndex: finished ? this.state.strokeCount : nextIndex,
          completed: this.state.completed + 1,
          done: finished,
        })
        return effects
      }
      case 'hint': {
        this.set({ hintTick: this.state.hintTick + 1 })
        break
      }
      default:
        break
    }
    return []
  }

  isDone(): boolean {
    return this.state.done
  }

  stars(): number | null {
    return starsForMistakes(this.state.mistakes)
  }

  autoAdvanceDelayMs(): number | null {
    return TIMING.writeAdvanceMs
  }

  /** 第 index 笔的朗读：有笔画名读“第二笔，撇”，没有就不读 */
  private strokeAnnouncement(index: number): StageEffect[] {
    const name = this.names[index]
    return name ? [{ kind: 'say', text: `${ordinal(index + 1)}笔，${name}` }] : []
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
      totalRounds: lesson.content.practice.tasks.length,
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
    const task = practice.tasks[round]
    if (!task) throw new Error(`练第 ${round + 1} 题缺少题目内容`)
    const count = Math.min(practice.perRound, task.distractors.length + 1)
    const picked = shuffle(task.distractors, this.random).slice(0, count - 1)
    return {
      ...this.state,
      round,
      options: shuffle([char, ...picked], this.random),
      phase: 'asking',
      wrongIndex: null,
    }
  }

  private prompt(): StageEffect {
    const task = this.lesson.content.practice.tasks[this.state.round]
    return { kind: 'say', text: task?.speech ?? this.lesson.content.practice.tasks[0]?.speech ?? this.lesson.content.char }
  }
}

// ---------------------------------------------------------------- 说

export interface SpeakState {
  /** 当前读到第几级：0 单字 → 1 词语 → 2 短句 */
  level: number
  levelCount: number
  phase: 'prompt' | 'listening' | 'done'
  /** 识别失败次数 */
  wrongTick: number
  /** 最后一级是否通过语音识别完成；兜底完成时为 false */
  matched: boolean
}

export class SpeakStage extends StateHolder<SpeakState> implements Stage<SpeakState> {
  readonly type = 'speak' as const

  constructor(private readonly lesson: LoadedLesson) {
    super({ level: 0, levelCount: lesson.content.speak.levels.length, phase: 'prompt', wrongTick: 0, matched: false })
  }

  enter(): StageEffect[] {
    this.set({ level: 0, phase: 'prompt', wrongTick: 0, matched: false })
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
      return this.passLevel(false)
    }

    if (action.type !== 'speakResult' || this.state.phase !== 'listening') return []
    if (!action.matched) {
      this.set({ phase: 'prompt', wrongTick: this.state.wrongTick + 1 })
      return [{ kind: 'sfx', name: 'wrong' }]
    }
    return this.passLevel(true)
  }

  /** 过了一级：还有下一级就换内容接着读，最后一级读完才进入 done */
  private passLevel(byVoice: boolean): StageEffect[] {
    const { levels, successLine } = this.lesson.content.speak
    const nextLevel = this.state.level + 1
    if (nextLevel >= levels.length) {
      this.set({ phase: 'done', matched: byVoice })
      const effects: StageEffect[] = [{ kind: 'sfx', name: byVoice ? 'correct' : 'pop' }]
      if (byVoice && successLine) effects.push({ kind: 'say', text: successLine })
      return effects
    }
    this.set({ level: nextLevel, phase: 'prompt', matched: byVoice })
    const effects: StageEffect[] = [{ kind: 'sfx', name: byVoice ? 'correct' : 'pop' }]
    const next = levels[nextLevel]
    if (next) effects.push({ kind: 'say', text: next.speech })
    return effects
  }

  isDone(): boolean {
    return this.state.phase === 'done'
  }

  stars(): number | null {
    return null
  }

  autoAdvanceDelayMs(): number | null {
    return TIMING.speakAdvanceMs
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
