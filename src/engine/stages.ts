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
  /** 已经完成的有效操作次数 */
  steps: number
  /** 需要完成的有效操作总次数 */
  goal: number
  done: boolean
}

export class PlayStage extends StateHolder<PlayState> implements Stage<PlayState> {
  readonly type = 'play' as const
  private readonly char: string
  private readonly doneSpeech: string
  private readonly doneSpeechMs: number
  private doneAt = 0
  private finalSpeechDone = false

  constructor(private readonly lesson: LoadedLesson) {
    super({ steps: 0, goal: lesson.content.play.goal ?? 3, done: false })
    this.char = lesson.content.char
    this.doneSpeech = lesson.content.play.doneSpeech ?? this.char
    this.doneSpeechMs = estimateSpeechMs(this.doneSpeech)
  }

  enter(): StageEffect[] {
    this.doneAt = 0
    this.finalSpeechDone = false
    this.set({ steps: 0, done: false })
    return [{ kind: 'say', text: this.lesson.content.play.speech }]
  }

  update(now: number): StageEffect[] {
    if (
      this.state.done &&
      !this.finalSpeechDone &&
      now - this.doneAt >= this.doneSpeechMs + 800
    ) {
      // 没有语音结束回调时走兜底时长，避免一直停在完成画面
      this.finalSpeechDone = true
    }
    return []
  }

  dispatch(action: StageAction, now: number): StageEffect[] {
    if (action.type === 'speechEnd') {
      if (this.state.done) this.finalSpeechDone = true
      return []
    }
    if (action.type !== 'playStep' || this.state.done) return []
    const steps = Math.min(this.state.goal, this.state.steps + 1)
    const done = steps >= this.state.goal
    this.set({ steps, done })
    if (done) {
      this.doneAt = now
      this.finalSpeechDone = false
      // 最后一步是玩环节的小高潮，顺势把本字再说一遍
      return [
        { kind: 'sfx', name: 'strokeDone' },
        { kind: 'say', text: this.doneSpeech },
      ]
    }
    // 每一次有效操作都读一遍这个字，玩里就建立初步印象
    return [
      { kind: 'sfx', name: 'pop' },
      { kind: 'say', text: this.char },
    ]
  }

  isDone(): boolean {
    return this.state.done
  }

  stars(): number | null {
    return null
  }

  autoAdvanceDelayMs(): number | null {
    // 收尾语音没读完不切到认环节
    return this.state.done && this.finalSpeechDone ? TIMING.playAdvanceMs : null
  }
}

// ---------------------------------------------------------------- 认

export type LearnPhase = 'writing' | 'sentence' | 'scatter' | 'playing' | 'done'

export interface LearnState {
  /** writing 写字动画只播一遍 → sentence 展示整句 → scatter 字块飞散 → playing 拖回虚位 → done 全部拼好 */
  phase: LearnPhase
  /** 句子里每个位置是否已经被正确填上 */
  filled: boolean[]
  /** 已填好的字数 */
  matched: number
  /** 最近一次拖错的虚位下标，没有则为 null */
  wrongSlot: number | null
  /** 拖错次数累加，用于重新触发抖动动画 */
  wrongTick: number
}

export class LearnStage extends StateHolder<LearnState> implements Stage<LearnState> {
  readonly type = 'learn' as const
  private readonly chars: string[]
  private readonly introSpeech: string
  private readonly sentenceSpeech: string
  private readonly speechMs: number
  private readonly sentenceSpeechMs: number
  private readonly finalSpeech: string
  private readonly finalSpeechMs: number
  private enteredAt = 0
  private phaseAt = 0
  private writingDone = false
  private speechDone = false
  private sentenceSpeechDone = false
  private finalSpeechDone = false

  constructor(lesson: LoadedLesson) {
    const chars = [...lesson.content.learn.sentence]
    super({
      phase: 'writing',
      filled: chars.map(() => false),
      matched: 0,
      wrongSlot: null,
      wrongTick: 0,
    })
    this.chars = chars
    // 认环节狐狸说的每一句气泡文案，都配上对应语音
    this.introSpeech = `${lesson.content.learn.line}。${lesson.content.learn.speech}`
    this.speechMs = estimateSpeechMs(this.introSpeech)
    // 整句只读一遍，拖动的字在拖对/拖错时逐个读出
    this.sentenceSpeech = `记住这句话：${lesson.content.learn.sentence}。`
    this.sentenceSpeechMs = estimateSpeechMs(this.sentenceSpeech)
    const doneSpeech = lesson.content.learn.doneSpeech ?? `${lesson.content.learn.sentence}。拼好啦！`
    this.finalSpeech = `${chars[chars.length - 1] ?? ''}。${doneSpeech}`
    this.finalSpeechMs = estimateSpeechMs(this.finalSpeech)
  }

  enter(now: number): StageEffect[] {
    this.enteredAt = now
    this.phaseAt = now
    this.writingDone = false
    this.speechDone = false
    this.sentenceSpeechDone = false
    this.finalSpeechDone = false
    this.set({ phase: 'writing', filled: this.chars.map(() => false), matched: 0, wrongSlot: null, wrongTick: 0 })
    return [{ kind: 'say', text: this.introSpeech }]
  }

  update(now: number): StageEffect[] {
    const { phase } = this.state
    if (phase === 'writing') {
      const speechSettled = this.speechDone || now - this.enteredAt >= this.speechMs + 800
      // 写字动画只播一遍：场景回调 learnWritingDone；没回调时按兜底时长推进
      const writingSettled = this.writingDone || now - this.enteredAt >= TIMING.learnWritingMs
      if (speechSettled && writingSettled) return this.startSentence(now)
      return []
    }
    if (phase === 'sentence') {
      const speechSettled = this.sentenceSpeechDone || now - this.phaseAt >= this.sentenceSpeechMs + 800
      if (now - this.phaseAt >= TIMING.learnSentenceMs && speechSettled) {
        this.phaseAt = now
        this.set({ phase: 'scatter' })
        // 狐狸气泡变成“把字拖回原位”时同步给出语音提醒
        return [{ kind: 'say', text: '把字拖回原位。' }]
      }
      return []
    }
    if (phase === 'scatter' && now - this.phaseAt >= TIMING.learnScatterMs) {
      this.phaseAt = now
      this.set({ phase: 'playing' })
      return []
    }
    if (phase === 'done' && !this.finalSpeechDone && now - this.phaseAt >= this.finalSpeechMs + 800) {
      // 没有语音引擎时走兜底时长，避免一直停在完成页
      this.finalSpeechDone = true
    }
    return []
  }

  dispatch(action: StageAction, now: number): StageEffect[] {
    const { phase } = this.state
    switch (action.type) {
      case 'speechEnd':
        if (phase === 'done') {
          this.finalSpeechDone = true
          return []
        }
        if (phase === 'sentence') {
          this.sentenceSpeechDone = true
          return []
        }
        if (phase !== 'writing') return []
        this.speechDone = true
        // 写字动画已经播完时，旁白一结束就进入句子
        if (this.writingDone) return this.startSentence(now)
        return []
      case 'learnWritingDone':
        if (phase !== 'writing') return []
        this.writingDone = true
        // 旁白提前读完时，写字动画一结束就进入句子
        if (this.speechDone || now - this.enteredAt >= this.speechMs + 800) return this.startSentence(now)
        return []
      case 'learnDrop': {
        if (phase !== 'playing') return []
        const { slot, char } = action
        if (slot < 0 || slot >= this.chars.length || this.state.filled[slot]) return []
        if (this.chars[slot] !== char) {
          this.set({ wrongSlot: slot, wrongTick: this.state.wrongTick + 1 })
          return [
            { kind: 'sfx', name: 'wrong' },
            { kind: 'say', text: `${char}。` },
          ]
        }
        const filled = this.state.filled.map((done, i) => (i === slot ? true : done))
        const matched = this.state.matched + 1
        if (matched === this.chars.length) {
          this.phaseAt = now
          this.finalSpeechDone = false
          this.set({ filled, matched, wrongSlot: null, phase: 'done' })
          return [
            { kind: 'sfx', name: 'correct' },
            { kind: 'say', text: this.finalSpeech },
          ]
        }
        this.set({ filled, matched, wrongSlot: null })
        return [
          { kind: 'sfx', name: 'pop' },
          { kind: 'say', text: `${char}。` },
        ]
      }
      default:
        return []
    }
  }

  isDone(): boolean {
    return this.state.phase === 'done'
  }

  stars(): number | null {
    return null
  }

  autoAdvanceDelayMs(): number | null {
    return this.state.phase === 'done' && this.finalSpeechDone ? TIMING.learnAdvanceMs : null
  }

  private startSentence(now: number): StageEffect[] {
    this.phaseAt = now
    this.sentenceSpeechDone = false
    this.set({ phase: 'sentence' })
    return [{ kind: 'say', text: this.sentenceSpeech }]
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
  private readonly doneSpeech: string
  private readonly doneSpeechMs: number
  private lastInteraction = 0
  private doneAt = 0
  private finalSpeechDone = false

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
    this.doneSpeech = lesson.content.write.doneLine ?? '全都写对啦'
    this.doneSpeechMs = estimateSpeechMs(this.doneSpeech)
  }

  enter(now: number): StageEffect[] {
    this.lastInteraction = now
    this.doneAt = 0
    this.finalSpeechDone = false
    const { write } = this.lesson.content
    return [{ kind: 'say', text: write.speech ?? write.line }]
  }

  update(now: number): StageEffect[] {
    if (this.state.done) {
      if (!this.finalSpeechDone && now - this.doneAt >= this.doneSpeechMs + 800) {
        // 没有语音结束回调时走兜底时长，避免一直停在完成画面
        this.finalSpeechDone = true
      }
      return []
    }
    if (now - this.lastInteraction >= TIMING.writeIdleHintMs) {
      this.lastInteraction = now
      this.set({ hintTick: this.state.hintTick + 1 })
    }
    return []
  }

  dispatch(action: StageAction, now: number): StageEffect[] {
    if (action.type === 'speechEnd') {
      if (this.state.done) this.finalSpeechDone = true
      return []
    }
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
          this.doneAt = now
          this.finalSpeechDone = false
          effects.push({ kind: 'say', text: this.doneSpeech })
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
    // 写完的收尾语音没读完不切到说环节
    return this.state.done && this.finalSpeechDone ? TIMING.writeAdvanceMs : null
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
  private readonly correctSpeech: string
  private readonly correctSpeechMs: number
  private correctAt = 0
  private correctSpeechDone = false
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
    this.correctSpeech = `答对了，这是「${lesson.content.char}」字。`
    this.correctSpeechMs = estimateSpeechMs(this.correctSpeech)
  }

  enter(): StageEffect[] {
    this.correctSpeechDone = false
    this.set(this.buildRound(0))
    return [this.prompt()]
  }

  update(now: number): StageEffect[] {
    const s = this.state
    if (s.wrongIndex !== null && now - this.wrongAt >= TIMING.wrongResetMs) {
      this.set({ wrongIndex: null })
    }
    if (s.phase === 'correct') {
      if (!this.correctSpeechDone && now - this.correctAt >= this.correctSpeechMs + 800) {
        // 没有语音结束回调时走兜底时长，避免卡在答对反馈
        this.correctSpeechDone = true
      }
      if (this.correctSpeechDone && now - this.correctAt >= TIMING.chooseRoundMs) {
        if (s.round + 1 >= s.totalRounds) {
          this.set({ phase: 'done' })
        } else {
          this.set(this.buildRound(s.round + 1))
          return [this.prompt()]
        }
      }
    }
    return []
  }

  dispatch(action: StageAction, now: number): StageEffect[] {
    if (action.type === 'practiceSelect') {
      const next = action.round
      if (!Number.isInteger(next) || next < 0 || next >= this.state.totalRounds) return []
      if (next === this.state.round && this.state.phase !== 'done') return []
      this.correctSpeechDone = false
      this.set(this.buildRound(next))
      return [this.prompt()]
    }
    if (action.type === 'speechEnd') {
      if (this.state.phase === 'correct') this.correctSpeechDone = true
      return []
    }
    if (action.type !== 'choose' || this.state.phase !== 'asking') return []
    const chosen = this.state.options[action.index]
    if (chosen === undefined) return []
    if (chosen === this.lesson.content.char) {
      this.correctAt = now
      this.correctSpeechDone = false
      this.set({ phase: 'correct', correctTick: this.state.correctTick + 1 })
      return [
        { kind: 'sfx', name: 'correct' },
        { kind: 'say', text: this.correctSpeech },
      ]
    }
    this.wrongAt = now
    this.set({ mistakes: this.state.mistakes + 1, wrongTick: this.state.wrongTick + 1, wrongIndex: action.index })
    return [
      { kind: 'sfx', name: 'wrong' },
      { kind: 'say', text: '答错了。' },
    ]
  }

  isDone(): boolean {
    return this.state.phase === 'done'
  }

  stars(): number | null {
    return starsForMistakes(this.state.mistakes)
  }

  autoAdvanceDelayMs(): number | null {
    return this.state.phase === 'done' ? TIMING.chooseAdvanceMs : null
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
  private readonly finalSpeechMs: number
  private doneAt = 0
  private finalSpeechDone = false

  constructor(private readonly lesson: LoadedLesson) {
    super({ level: 0, levelCount: lesson.content.speak.levels.length, phase: 'prompt', wrongTick: 0, matched: false })
    this.finalSpeechMs = estimateSpeechMs(lesson.content.speak.successLine ?? '读得真好！')
  }

  enter(): StageEffect[] {
    this.finalSpeechDone = false
    this.set({ level: 0, phase: 'prompt', wrongTick: 0, matched: false })
    return [{ kind: 'say', text: this.lesson.content.speak.speech }]
  }

  update(now: number): StageEffect[] {
    const { phase } = this.state
    // 没有语音回调时按兜底时长结束，避免一直停在完成页
    if (phase === 'done' && !this.finalSpeechDone && now - this.doneAt >= this.finalSpeechMs + 800) {
      this.finalSpeechDone = true
    }
    return []
  }

  dispatch(action: StageAction, now = 0): StageEffect[] {
    if (action.type === 'speakSelect') {
      const next = action.level
      if (!Number.isInteger(next) || next < 0 || next >= this.state.levelCount) return []
      if (next === this.state.level && this.state.phase !== 'done') return []
      this.finalSpeechDone = false
      this.set({ level: next, phase: 'prompt', wrongTick: 0, matched: false })
      const level = this.lesson.content.speak.levels[next]
      return level ? [{ kind: 'say', text: level.speech }] : []
    }

    if (action.type === 'speechEnd') {
      if (this.state.phase === 'done') this.finalSpeechDone = true
      return []
    }

    if (this.state.phase === 'done') return []

    if (action.type === 'speakStart') {
      this.set({ phase: 'listening' })
      return []
    }

    if (action.type === 'speakFallback') {
      return this.passLevel(false, now)
    }

    if (action.type !== 'speakResult' || this.state.phase !== 'listening') return []
    if (!action.matched) {
      this.set({ phase: 'prompt', wrongTick: this.state.wrongTick + 1 })
      return [{ kind: 'sfx', name: 'wrong' }]
    }
    return this.passLevel(true, now)
  }

  /** 过了一级：还有下一级就换内容接着读，最后一级读完才进入 done */
  private passLevel(byVoice: boolean, now: number): StageEffect[] {
    const { levels, successLine } = this.lesson.content.speak
    const nextLevel = this.state.level + 1
    if (nextLevel >= levels.length) {
      const hasFinalSpeech = byVoice && Boolean(successLine)
      this.doneAt = now
      this.finalSpeechDone = !hasFinalSpeech
      this.set({ phase: 'done', matched: byVoice })
      const effects: StageEffect[] = [{ kind: 'sfx', name: byVoice ? 'correct' : 'pop' }]
      if (hasFinalSpeech) effects.push({ kind: 'say', text: successLine! })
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
    return this.state.phase === 'done' && this.finalSpeechDone ? TIMING.speakAdvanceMs : null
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
