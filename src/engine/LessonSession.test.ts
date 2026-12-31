import { describe, expect, it } from 'vitest'
import { assertLesson } from '@/content/validate'
import type { LoadedLesson } from '@/content/types'
import { appleContent as lessonJson, appleHanzi as hanzi } from '@/lessons/apple'
import {
  LessonSession,
  TIMING,
  estimateSpeechMs,
  ordinal,
  starsForMistakes,
  type LearnState,
  type PlayState,
  type PracticeState,
  type SpeakState,
  type Stage,
  type WriteState,
} from './index'

const stageState = <T>(stage: Stage<unknown>): T => stage.getState() as T

function makeLesson(): LoadedLesson {
  return { content: assertLesson(lessonJson), hanzi }
}

/** 按笔顺把整字写完（hanzi-writer 每写完一笔上报剩余笔画数） */
function completeWrite(session: LessonSession, at: number): void {
  for (let i = 0; i < hanzi.strokes.length; i++) {
    session.dispatch({ type: 'writerStrokeDone', remaining: hanzi.strokes.length - 1 - i }, at)
  }
}

/** 点完三只苹果，停在“认”环节开头 */
function reachLearn(session: LessonSession, now = 0): number {
  session.start(now)
  for (let i = 0; i < (lessonJson.play.goal ?? 3); i++) session.dispatch({ type: 'playStep' }, now)
  session.dispatch({ type: 'speechEnd' }, now)
  session.update(now)
  const learnAt = now + TIMING.playAdvanceMs
  session.update(learnAt)
  return learnAt
}

const LEARN_INTRO_SPEECH = `${lessonJson.learn.line}。${lessonJson.learn.speech}`
const LEARN_CHARS = [...lessonJson.learn.sentence]
const LEARN_SENTENCE_SPEECH = `记住这句话：${lessonJson.learn.sentence}。`
const LEARN_DRAG_SPEECH = '把字拖回原位。'
const LEARN_DONE_SPEECH = `${LEARN_CHARS[LEARN_CHARS.length - 1] ?? ''}。${lessonJson.learn.doneSpeech}`
const LEARN_SENTENCE_MS = Math.max(
  TIMING.learnSentenceMs,
  estimateSpeechMs(LEARN_SENTENCE_SPEECH),
)

/** 走完“玩、认”，停在“练”环节开头：写字播一遍 → 整句展示 → 散开 → 拖回全部虚位 → 自动推进 */
function reachPractice(session: LessonSession, now = 0): number {
  const learnAt = reachLearn(session, now)
  const chars = [...lessonJson.learn.sentence]
  session.update(learnAt)
  session.dispatch({ type: 'speechEnd' }, learnAt + 1)
  session.dispatch({ type: 'learnWritingDone' }, learnAt + 2)
  const sentenceAt = learnAt + 2
  session.dispatch({ type: 'speechEnd' }, sentenceAt + 1)
  session.update(sentenceAt + LEARN_SENTENCE_MS)
  let time = sentenceAt + LEARN_SENTENCE_MS + TIMING.learnScatterMs
  session.update(time)
  for (let slot = 0; slot < chars.length; slot++) {
    session.dispatch({ type: 'learnDrop', slot, char: chars[slot]! }, time)
  }
  session.dispatch({ type: 'speechEnd' }, ++time)
  session.update(time)
  time += TIMING.learnAdvanceMs
  session.update(time)
  return time
}

/** 走完“玩、认、练”，停在“写”环节开头 */
function reachWrite(session: LessonSession, now = 0): number {
  let time = reachPractice(session, now)
  for (let round = 0; round < lessonJson.practice.tasks.length; round++) {
    const practice = session.getSnapshot().stage
    const { options } = stageState<PracticeState>(practice)
    const right = options.indexOf('苹')
    session.dispatch({ type: 'choose', index: right }, time)
    session.dispatch({ type: 'speechEnd' }, time)
    time += TIMING.chooseRoundMs
    session.update(time)
  }
  time += TIMING.chooseAdvanceMs
  session.update(time)
  return time
}

/** 走完“写”，停在“说”环节开头 */
function reachSpeak(session: LessonSession, now = 0): number {
  const writeAt = reachWrite(session, now)
  completeWrite(session, writeAt)
  session.dispatch({ type: 'speechEnd' }, writeAt + 1)
  session.update(writeAt + 1)
  const speakAt = writeAt + 1 + TIMING.writeAdvanceMs
  session.update(speakAt)
  return speakAt
}

describe('计分与序数', () => {
  it('失误越少星星越多', () => {
    expect([0, 1, 2, 3, 4, 9].map(starsForMistakes)).toEqual([3, 3, 2, 2, 1, 1])
  })

  it('序数读法', () => {
    expect([1, 2, 3, 12].map(ordinal)).toEqual(['第一', '第二', '第三', '第12'])
  })
})

describe('LessonSession', () => {
  it('玩环节：摘苹果时读出「苹」，摘完三只自动进入 learn，且不计星', () => {
    const session = new LessonSession(makeLesson())
    expect(session.getSnapshot()).toMatchObject({ index: 0, stepIndex: 0, stepTotal: 5 })
    expect(session.start(0)).toEqual([{ kind: 'say', text: lessonJson.play.speech }])
    const play = session.getSnapshot().stage

    expect(session.dispatch({ type: 'playStep' }, 1)).toEqual([
      { kind: 'sfx', name: 'pop' },
      { kind: 'say', text: '苹' },
    ])
    expect(session.dispatch({ type: 'playStep' }, 2)).toEqual([
      { kind: 'sfx', name: 'pop' },
      { kind: 'say', text: '苹' },
    ])
    expect(session.dispatch({ type: 'playStep' }, 3)).toEqual([
      { kind: 'sfx', name: 'strokeDone' },
      { kind: 'say', text: lessonJson.play.doneSpeech },
    ])
    expect(stageState<PlayState>(play)).toEqual({ steps: 3, goal: 3, done: true })
    expect(session.dispatch({ type: 'playStep' }, 4)).toEqual([])
    expect(play.stars()).toBeNull()

    // 收尾语音没读完前不会切到认环节
    expect(session.update(5)).toEqual([])
    expect(session.getSnapshot().stage.type).toBe('play')
    expect(session.dispatch({ type: 'speechEnd' }, 6)).toEqual([])
    expect(session.update(6)).toEqual([])
    expect(session.update(6 + TIMING.playAdvanceMs - 1)).toEqual([])
    expect(session.update(6 + TIMING.playAdvanceMs)).toEqual([{ kind: 'say', text: LEARN_INTRO_SPEECH }])
    expect(session.getSnapshot()).toMatchObject({ index: 1, stepIndex: 1, stage: { type: 'learn' } })
  })

  it('按内容里的五步顺序走完整节课', () => {
    const finished: number[] = []
    const session = new LessonSession(makeLesson(), {
      onFinished: (stars) => finished.push(stars),
      random: () => 0.5,
    })
    expect(session.getSnapshot().stage.type).toBe('play')
    expect(session.start(0)).toEqual([{ kind: 'say', text: lessonJson.play.speech }])

    for (let i = 0; i < (lessonJson.play.goal ?? 3); i++) session.dispatch({ type: 'playStep' }, 1)
    session.dispatch({ type: 'speechEnd' }, 1)
    session.update(2)
    const learnAt = 2 + TIMING.playAdvanceMs
    session.update(learnAt)
    expect(session.getSnapshot()).toMatchObject({ index: 1, stepIndex: 1, stage: { type: 'learn' } })

    // 认：先看一遍笔顺（只自动播一遍），然后整句展示 → 字块散开 → 拖回虚位
    const learn = session.getSnapshot().stage
    const chars = [...lessonJson.learn.sentence]
    expect(stageState<LearnState>(learn)).toMatchObject({ phase: 'writing', matched: 0 })
    expect(session.dispatch({ type: 'next' }, learnAt + 1)).toEqual([])
    expect(session.dispatch({ type: 'learnDrop', slot: 0, char: chars[0]! }, learnAt + 1)).toEqual([])
    // 只回调写字完成、旁白还没结束时，仍然停在 writing
    expect(session.dispatch({ type: 'learnWritingDone' }, learnAt + 2)).toEqual([])
    expect(stageState<LearnState>(learn).phase).toBe('writing')
    expect(session.dispatch({ type: 'speechEnd' }, learnAt + 3)).toEqual([
      { kind: 'say', text: LEARN_SENTENCE_SPEECH },
    ])
    const sentenceAt = learnAt + 3
    expect(stageState<LearnState>(learn).phase).toBe('sentence')

    expect(session.dispatch({ type: 'speechEnd' }, sentenceAt + 1)).toEqual([])
    expect(session.update(sentenceAt + TIMING.learnSentenceMs - 1)).toEqual([])
    expect(session.update(sentenceAt + TIMING.learnSentenceMs)).toEqual([
      { kind: 'say', text: LEARN_DRAG_SPEECH },
    ])
    expect(stageState<LearnState>(learn).phase).toBe('scatter')
    let time = sentenceAt + TIMING.learnSentenceMs + TIMING.learnScatterMs
    expect(session.update(time)).toEqual([])
    expect(stageState<LearnState>(learn).phase).toBe('playing')

    // 拖错：不算完成，只记一次 wrongSlot，同时说出拖动的字
    expect(session.dispatch({ type: 'learnDrop', slot: 1, char: chars[0]! }, time + 1)).toEqual([
      { kind: 'sfx', name: 'wrong' },
      { kind: 'say', text: `${chars[0]}。` },
    ])
    expect(stageState<LearnState>(learn)).toMatchObject({ matched: 0, wrongSlot: 1, wrongTick: 1 })

    // 逐字拖回：前几个 pop + 报字，最后一个全部匹配成功播 correct + 报字 + 整句播报
    for (let slot = 0; slot < chars.length; slot++) {
      time += 2
      const effects = session.dispatch({ type: 'learnDrop', slot, char: chars[slot]! }, time)
      if (slot === chars.length - 1) {
        expect(effects).toEqual([
          { kind: 'sfx', name: 'correct' },
          { kind: 'say', text: LEARN_DONE_SPEECH },
        ])
      } else {
        expect(effects).toEqual([
          { kind: 'sfx', name: 'pop' },
          { kind: 'say', text: `${chars[slot]}。` },
        ])
      }
    }
    expect(stageState<LearnState>(learn)).toMatchObject({ phase: 'done', matched: chars.length, wrongSlot: null })
    expect(stageState<LearnState>(learn).filled).toEqual(chars.map(() => true))
    expect(learn.isDone()).toBe(true)
    expect(learn.stars()).toBeNull()

    // 完成后要等完成语音读完，再停留一小段才进入练
    time += 10
    expect(session.update(time)).toEqual([])
    expect(session.update(time + TIMING.learnAdvanceMs)).toEqual([])
    expect(session.getSnapshot().stage.type).toBe('learn')
    expect(session.dispatch({ type: 'speechEnd' }, time)).toEqual([])
    time += 1
    expect(session.update(time)).toEqual([])
    time += TIMING.learnAdvanceMs - 1
    expect(session.update(time)).toEqual([])
    time += 1
    expect(session.update(time)).toEqual([{ kind: 'say', text: lessonJson.practice.tasks[0]!.speech }])
    expect(session.getSnapshot()).toMatchObject({ index: 2, stepIndex: 2, stage: { type: 'practice' } })

    const practice = session.getSnapshot().stage
    const tasks = lessonJson.practice.tasks
    for (let round = 0; round < tasks.length; round++) {
      const { options } = stageState<PracticeState>(practice)
      expect(options).toHaveLength(lessonJson.practice.perRound)
      expect(new Set(options).size).toBe(options.length)
      const right = options.indexOf('苹')
      const wrong = (right + 1) % options.length
      if (round === 0) {
        expect(session.dispatch({ type: 'choose', index: wrong }, time)).toEqual([
          { kind: 'sfx', name: 'wrong' },
          { kind: 'say', text: '答错了。' },
        ])
        expect(stageState<PracticeState>(practice)).toMatchObject({ mistakes: 1, wrongIndex: wrong })
        expect(session.dispatch({ type: 'choose', index: wrong }, time + 1)).toEqual([
          { kind: 'sfx', name: 'wrong' },
          { kind: 'say', text: '答错了。' },
        ])
        session.update(time + 1 + TIMING.wrongResetMs)
        expect(stageState<PracticeState>(practice).wrongIndex).toBeNull()
        time += 1 + TIMING.wrongResetMs
      }
      expect(session.dispatch({ type: 'choose', index: right }, time)).toEqual([
        { kind: 'sfx', name: 'correct' },
        { kind: 'say', text: '答对了，这是「苹」字。' },
      ])
      expect(session.dispatch({ type: 'speechEnd' }, time)).toEqual([])
      time += TIMING.chooseRoundMs
      session.update(time)
    }
    expect(stageState<PracticeState>(practice).phase).toBe('done')
    expect(practice.stars()).toBe(2)

    time += TIMING.chooseAdvanceMs
    expect(session.update(time)).toEqual([{ kind: 'say', text: lessonJson.write.speech }])
    expect(session.getSnapshot()).toMatchObject({ index: 3, stepIndex: 3, stage: { type: 'write' } })

    const write = session.getSnapshot().stage
    const writeAt = time
    expect(session.dispatch({ type: 'writerMistake' }, writeAt)).toEqual([{ kind: 'sfx', name: 'wrong' }])
    expect(session.dispatch({ type: 'writerMistake' }, writeAt + 1)).toEqual([{ kind: 'sfx', name: 'wrong' }])
    expect(session.dispatch({ type: 'writerStrokeDone', remaining: hanzi.strokes.length - 1 }, writeAt + 2)).toEqual([
      { kind: 'sfx', name: 'strokeDone' },
      { kind: 'say', text: '第二笔，竖' },
    ])
    for (let i = 1; i < hanzi.strokes.length; i++) {
      const effects = session.dispatch({ type: 'writerStrokeDone', remaining: hanzi.strokes.length - 1 - i }, writeAt + 3)
      if (i === hanzi.strokes.length - 1) {
        expect(effects).toEqual([
          { kind: 'sfx', name: 'strokeDone' },
          { kind: 'say', text: lessonJson.write.doneLine },
        ])
      }
    }
    expect(stageState<WriteState>(write)).toMatchObject({
      done: true,
      completed: hanzi.strokes.length,
      strokeIndex: hanzi.strokes.length,
      mistakes: 2,
    })
    expect(write.stars()).toBe(2)

    // 写完的收尾语音没读完前不会切到说环节
    const writeDoneAt = writeAt + 11
    expect(session.update(writeDoneAt - 1)).toEqual([])
    expect(session.dispatch({ type: 'speechEnd' }, writeDoneAt)).toEqual([])
    expect(session.update(writeDoneAt)).toEqual([])
    const speakAt = writeDoneAt + TIMING.writeAdvanceMs
    expect(session.update(speakAt - 1)).toEqual([])
    expect(session.update(speakAt)).toEqual([{ kind: 'say', text: lessonJson.speak.speech }])
    expect(session.getSnapshot()).toMatchObject({ index: 4, stepIndex: 4, stage: { type: 'speak' } })

    const speak = session.getSnapshot().stage
    const levels = lessonJson.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])

    // 第 1 级：读错会重试，读对后进入第 2 级（词语）
    expect(session.dispatch({ type: 'speakStart' }, speakAt + 1)).toEqual([])
    expect(session.dispatch({ type: 'speakResult', matched: false }, speakAt + 2)).toEqual([
      { kind: 'sfx', name: 'wrong' },
    ])
    expect(stageState<SpeakState>(speak)).toMatchObject({ level: 0, phase: 'prompt', wrongTick: 1 })
    session.dispatch({ type: 'speakStart' }, speakAt + 3)
    expect(session.dispatch({ type: 'speakResult', matched: true, transcript: '苹' }, speakAt + 4)).toEqual([
      { kind: 'sfx', name: 'correct' },
      { kind: 'say', text: levels[1]!.speech },
    ])
    expect(stageState<SpeakState>(speak)).toMatchObject({ level: 1, phase: 'prompt' })

    // 第 2 级：词语 → 第 3 级（短句）
    session.dispatch({ type: 'speakStart' }, speakAt + 5)
    expect(session.dispatch({ type: 'speakResult', matched: true, transcript: '苹果' }, speakAt + 6)).toEqual([
      { kind: 'sfx', name: 'correct' },
      { kind: 'say', text: levels[2]!.speech },
    ])
    expect(stageState<SpeakState>(speak)).toMatchObject({ level: 2, phase: 'prompt' })

    // 第 3 级：短句读完，整个「说」完成
    session.dispatch({ type: 'speakStart' }, speakAt + 7)
    expect(
      session.dispatch({ type: 'speakResult', matched: true, transcript: '苹果红红的甜甜的' }, speakAt + 8),
    ).toEqual([
      { kind: 'sfx', name: 'correct' },
      { kind: 'say', text: lessonJson.speak.successLine },
    ])
    expect(stageState<SpeakState>(speak)).toMatchObject({ level: 2, phase: 'done', matched: true })
    expect(speak.stars()).toBeNull()

    // 表扬语音还没读完时不自动进结算
    session.update(speakAt + 8 + TIMING.speakAdvanceMs)
    expect(session.getSnapshot().stage.type).toBe('speak')
    expect(session.dispatch({ type: 'speechEnd' }, speakAt + 9)).toEqual([])
    const resultEffects = session.dispatch({ type: 'next' }, speakAt + 10)
    expect(resultEffects).toEqual([
      { kind: 'sfx', name: 'fanfare' },
      { kind: 'say', text: lessonJson.result.speech },
    ])
    expect(session.getSnapshot()).toMatchObject({ index: 5, stepIndex: 5, stepTotal: 5, stage: { type: 'result' } })
    expect(stageState<{ stars: number }>(session.getSnapshot().stage).stars).toBe(2)

    // 最后一步触发完成
    expect(finished).toEqual([])
    session.dispatch({ type: 'next' }, speakAt + 10)
    expect(session.getSnapshot().finished).toBe(true)
    expect(finished).toEqual([2])
    expect(session.dispatch({ type: 'next' }, speakAt + 11)).toEqual([])
    expect(session.update(speakAt + 12)).toEqual([])
    expect(finished).toEqual([2])
  })

  it('说环节：点击字/词/句可以直接切换当前要读的内容', () => {
    const session = new LessonSession(makeLesson())
    const speakAt = reachSpeak(session)
    const speak = session.getSnapshot().stage
    const levels = lessonJson.speak.levels

    expect(session.dispatch({ type: 'speakSelect', level: 2 }, speakAt + 1)).toEqual([
      { kind: 'say', text: levels[2]!.speech },
    ])
    expect(stageState<SpeakState>(speak)).toMatchObject({ level: 2, phase: 'prompt', matched: false })
    expect(session.dispatch({ type: 'speakSelect', level: 1 }, speakAt + 2)).toEqual([
      { kind: 'say', text: levels[1]!.speech },
    ])
    expect(stageState<SpeakState>(speak)).toMatchObject({ level: 1, phase: 'prompt' })
    expect(session.dispatch({ type: 'speakSelect', level: 99 }, speakAt + 3)).toEqual([])
    expect(session.dispatch({ type: 'speakSelect', level: 1 }, speakAt + 4)).toEqual([])

    session.dispatch({ type: 'speakStart' }, speakAt + 5)
    expect(session.dispatch({ type: 'speakResult', matched: true }, speakAt + 6)).toEqual([
      { kind: 'sfx', name: 'correct' },
      { kind: 'say', text: levels[2]!.speech },
    ])
    expect(stageState<SpeakState>(speak)).toMatchObject({ level: 2, phase: 'prompt' })
  })

  it('说最后一级的表扬语音读完并停留后才自动进入结算', () => {
    const session = new LessonSession(makeLesson())
    const speakAt = reachSpeak(session)
    const speak = session.getSnapshot().stage
    session.dispatch({ type: 'speakSelect', level: 2 }, speakAt + 1)
    session.dispatch({ type: 'speakStart' }, speakAt + 2)
    expect(session.dispatch({ type: 'speakResult', matched: true }, speakAt + 3)).toEqual([
      { kind: 'sfx', name: 'correct' },
      { kind: 'say', text: lessonJson.speak.successLine },
    ])
    expect(stageState<SpeakState>(speak)).toMatchObject({ phase: 'done' })

    session.update(speakAt + 4)
    session.update(speakAt + 4 + TIMING.speakAdvanceMs)
    expect(session.getSnapshot().stage.type).toBe('speak')

    expect(session.dispatch({ type: 'speechEnd' }, speakAt + 5)).toEqual([])
    session.update(speakAt + 6)
    session.update(speakAt + 6 + TIMING.speakAdvanceMs - 1)
    expect(session.getSnapshot().stage.type).toBe('speak')
    session.update(speakAt + 6 + TIMING.speakAdvanceMs)
    expect(session.getSnapshot().stage.type).toBe('result')
  })

  it('练按 tasks 顺序出题，三题分别是听音、看图、看字形', () => {
    const session = new LessonSession(makeLesson(), { random: () => 0.5 })
    const time0 = reachPractice(session)
    const tasks = lessonJson.practice.tasks
    expect(tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    const practice = session.getSnapshot().stage
    expect(session.dispatch({ type: 'next' }, time0 - 1)).toEqual([])

    let time = time0
    for (let round = 0; round < tasks.length; round++) {
      const task = tasks[round]!
      const state = stageState<PracticeState>(practice)
      expect(state.round).toBe(round)
      expect(state.options).toHaveLength(lessonJson.practice.perRound)
      expect(new Set(state.options).size).toBe(state.options.length)
      for (const option of state.options) {
        expect(option === '苹' || task.distractors.includes(option)).toBe(true)
      }
      if (round === 2) expect(state.options).not.toContain('果')

      session.dispatch({ type: 'choose', index: state.options.indexOf('苹') }, time)
      session.dispatch({ type: 'speechEnd' }, time)
      time += TIMING.chooseRoundMs
      if (round + 1 < tasks.length) {
        expect(session.update(time)).toEqual([{ kind: 'say', text: tasks[round + 1]!.speech }])
      } else {
        expect(session.update(time)).toEqual([])
      }
    }
    expect(stageState<PracticeState>(practice).phase).toBe('done')
  })

  it('练环节：点击进度可以直接切到任意一题', () => {
    const session = new LessonSession(makeLesson(), { random: () => 0.5 })
    const practiceAt = reachPractice(session)
    const practice = session.getSnapshot().stage
    const tasks = lessonJson.practice.tasks

    expect(session.dispatch({ type: 'practiceSelect', round: 2 }, practiceAt + 1)).toEqual([
      { kind: 'say', text: tasks[2]!.speech },
    ])
    expect(stageState<PracticeState>(practice)).toMatchObject({ round: 2, phase: 'asking', wrongIndex: null })
    expect(stageState<PracticeState>(practice).options).toContain('苹')

    expect(session.dispatch({ type: 'practiceSelect', round: 0 }, practiceAt + 2)).toEqual([
      { kind: 'say', text: tasks[0]!.speech },
    ])
    expect(stageState<PracticeState>(practice)).toMatchObject({ round: 0, phase: 'asking' })
    expect(session.dispatch({ type: 'practiceSelect', round: 0 }, practiceAt + 3)).toEqual([])
    expect(session.dispatch({ type: 'practiceSelect', round: 99 }, practiceAt + 4)).toEqual([])
    expect(session.dispatch({ type: 'practiceSelect', round: -1 }, practiceAt + 5)).toEqual([])

    // 切题后答对可以正常推进
    const state = stageState<PracticeState>(practice)
    session.dispatch({ type: 'choose', index: state.options.indexOf('苹') }, practiceAt + 6)
    session.dispatch({ type: 'speechEnd' }, practiceAt + 7)
    expect(session.update(practiceAt + 7 + TIMING.chooseRoundMs)).toEqual([{ kind: 'say', text: tasks[1]!.speech }])
    expect(stageState<PracticeState>(practice).round).toBe(1)
  })

  it('认、说环节完成后靠自动推进进入下一步', () => {
    const session = new LessonSession(makeLesson())
    const learnAt = reachLearn(session, 0)
    const chars = [...lessonJson.learn.sentence]
    session.update(learnAt)
    session.dispatch({ type: 'speechEnd' }, learnAt + 1)
    session.dispatch({ type: 'learnWritingDone' }, learnAt + 2)
    const sentenceAt = learnAt + 2
    session.dispatch({ type: 'speechEnd' }, sentenceAt + 1)
    session.update(sentenceAt + LEARN_SENTENCE_MS)
    let learnTime = sentenceAt + LEARN_SENTENCE_MS + TIMING.learnScatterMs
    session.update(learnTime)
    chars.forEach((ch, slot) => session.dispatch({ type: 'learnDrop', slot, char: ch }, ++learnTime))
    session.dispatch({ type: 'speechEnd' }, ++learnTime)
    session.update(learnTime)
    expect(session.getSnapshot().stage.type).toBe('learn')
    session.update(learnTime + TIMING.learnAdvanceMs)
    expect(session.getSnapshot().stage.type).toBe('practice')

    const speakAt = reachSpeak(session)
    const levels = lessonJson.speak.levels
    expect(session.dispatch({ type: 'speakFallback' }, speakAt + 1)).toEqual([
      { kind: 'sfx', name: 'pop' },
      { kind: 'say', text: levels[1]!.speech },
    ])
    expect(session.dispatch({ type: 'speakFallback' }, speakAt + 2)).toEqual([
      { kind: 'sfx', name: 'pop' },
      { kind: 'say', text: levels[2]!.speech },
    ])
    expect(session.dispatch({ type: 'speakFallback' }, speakAt + 3)).toEqual([{ kind: 'sfx', name: 'pop' }])
    session.update(speakAt + 4)
    expect(session.getSnapshot().stage.type).toBe('speak')
    session.update(speakAt + 4 + TIMING.speakAdvanceMs)
    expect(session.getSnapshot().stage.type).toBe('result')
  })

  it('speak 支持兜底完成且不阻断进入结算', () => {
    const session = new LessonSession(makeLesson())
    const speakAt = reachSpeak(session)
    const speak = session.getSnapshot().stage
    for (let i = 0; i < lessonJson.speak.levels.length; i++) {
      session.dispatch({ type: 'speakFallback' }, speakAt + 1 + i)
    }
    expect(stageState<SpeakState>(speak)).toMatchObject({ phase: 'done', matched: false })
    expect(speak.isDone()).toBe(true)
    expect(speak.stars()).toBeNull()
    expect(session.dispatch({ type: 'next' }, speakAt + 2)).toEqual([
      { kind: 'sfx', name: 'fanfare' },
      { kind: 'say', text: lessonJson.result.speech },
    ])
    expect(session.getSnapshot()).toMatchObject({ index: 5, stepIndex: 5, stage: { type: 'result' } })
  })

  it('replay 回到第一个环节并清空计分', () => {
    const session = new LessonSession(makeLesson(), { random: () => 0.1 })
    const writeAt = reachWrite(session)
    expect(session.getSnapshot()).toMatchObject({ index: 3, stepIndex: 3, stage: { type: 'write' } })
    expect(session.dispatch({ type: 'replay' }, writeAt + 10)).toEqual([{ kind: 'say', text: lessonJson.play.speech }])
    expect(session.getSnapshot()).toMatchObject({
      index: 0,
      stepIndex: 0,
      finished: false,
      stage: { type: 'play' },
    })
  })

  it('久不落笔会自动请求演示笔顺，落笔后重新计时', () => {
    const session = new LessonSession(makeLesson())
    const entered = reachWrite(session, 0)
    const write = session.getSnapshot().stage
    session.update(entered + TIMING.writeIdleHintMs - 1)
    expect(stageState<WriteState>(write).hintTick).toBe(0)
    session.update(entered + TIMING.writeIdleHintMs)
    expect(stageState<WriteState>(write).hintTick).toBe(1)

    session.dispatch({ type: 'writerStrokeDone', remaining: hanzi.strokes.length - 1 }, entered + 6000)
    session.update(entered + 6000 + TIMING.writeIdleHintMs - 1)
    expect(stageState<WriteState>(write).hintTick).toBe(1)
  })

  it('没有语音时认字环节靠超时也能推进到句子', () => {
    const session = new LessonSession(makeLesson())
    const learnAt = reachLearn(session, 0)
    session.update(learnAt)
    expect(session.getSnapshot().stage.isDone()).toBe(false)
    // 既没有 speechEnd、也没有写字完成回调时，靠兜底时长进入句子
    const fallbackAt = learnAt + Math.max(TIMING.learnWritingMs, estimateSpeechMs(LEARN_INTRO_SPEECH) + 800)
    session.update(fallbackAt)
    expect(stageState<LearnState>(session.getSnapshot().stage).phase).toBe('sentence')
  })

  it('认环节：写字段落到兜底时长后自动进入句子', () => {
    const session = new LessonSession(makeLesson())
    const learnAt = reachLearn(session, 0)
    const learn = session.getSnapshot().stage
    session.update(learnAt + 1)
    session.dispatch({ type: 'speechEnd' }, learnAt + 2)
    expect(stageState<LearnState>(learn).phase).toBe('writing')
    expect(session.update(learnAt + TIMING.learnWritingMs)).toEqual([
      { kind: 'say', text: LEARN_SENTENCE_SPEECH },
    ])
    expect(stageState<LearnState>(learn).phase).toBe('sentence')
  })

  it('管理员跳关：jumpTo 直接进入指定环节，越界忽略，可跳回前面或结算页', () => {
    const session = new LessonSession(makeLesson())
    session.start(0)
    const effects = session.jumpTo(3, 10)
    expect(effects.some((effect) => effect.kind === 'say')).toBe(true)
    expect(session.getSnapshot()).toMatchObject({ index: 3, stepIndex: 3 })
    expect(session.getSnapshot().stage.type).toBe('write')
    // 已经在写环节，再跳一次写不重复进入
    expect(session.jumpTo(3, 11)).toEqual([])
    // 越界忽略
    expect(session.jumpTo(99, 12)).toEqual([])
    expect(session.jumpTo(-1, 13)).toEqual([])
    // 跳回玩环节
    expect(session.jumpTo(0, 20).some((effect) => effect.kind === 'say')).toBe(true)
    expect(session.getSnapshot().stage.type).toBe('play')
    // 直接跳到结算页
    session.jumpTo(5, 30)
    expect(session.getSnapshot()).toMatchObject({ index: 5, stepIndex: 5 })
    expect(session.getSnapshot().stage.type).toBe('result')
  })

  it('认环节：填好的虚位不再接受拖动，拖错不增加 matched', () => {
    const session = new LessonSession(makeLesson())
    const learnAt = reachLearn(session, 0)
    const learn = session.getSnapshot().stage
    const chars = [...lessonJson.learn.sentence]
    session.dispatch({ type: 'speechEnd' }, learnAt + 1)
    session.dispatch({ type: 'learnWritingDone' }, learnAt + 2)
    const sentenceAt = learnAt + 2
    session.dispatch({ type: 'speechEnd' }, sentenceAt + 1)
    session.update(sentenceAt + LEARN_SENTENCE_MS)
    const playingAt = sentenceAt + LEARN_SENTENCE_MS + TIMING.learnScatterMs
    session.update(playingAt)
    expect(session.dispatch({ type: 'learnDrop', slot: 0, char: chars[0]! }, playingAt + 1)).toEqual([
      { kind: 'sfx', name: 'pop' },
      { kind: 'say', text: `${chars[0]}。` },
    ])
    expect(session.dispatch({ type: 'learnDrop', slot: 1, char: chars[0]! }, playingAt + 2)).toEqual([
      { kind: 'sfx', name: 'wrong' },
      { kind: 'say', text: `${chars[0]}。` },
    ])
    expect(session.dispatch({ type: 'learnDrop', slot: 0, char: chars[0]! }, playingAt + 3)).toEqual([])
    expect(stageState<LearnState>(learn)).toMatchObject({ matched: 1, wrongSlot: 1 })
  })

  it('认环节：没有完成语音回调时，靠兜底时长和停留时间进入练', () => {
    const session = new LessonSession(makeLesson())
    const learnAt = reachLearn(session, 0)
    const chars = [...lessonJson.learn.sentence]
    session.dispatch({ type: 'speechEnd' }, learnAt + 1)
    session.dispatch({ type: 'learnWritingDone' }, learnAt + 2)
    const sentenceAt = learnAt + 2
    session.dispatch({ type: 'speechEnd' }, sentenceAt + 1)
    session.update(sentenceAt + LEARN_SENTENCE_MS)
    let time = sentenceAt + LEARN_SENTENCE_MS + TIMING.learnScatterMs
    session.update(time)
    chars.forEach((ch, slot) => session.dispatch({ type: 'learnDrop', slot, char: ch }, ++time))
    const doneAt = time
    const finalSpeechMs = estimateSpeechMs(LEARN_DONE_SPEECH)
    expect(session.update(doneAt + finalSpeechMs + 799)).toEqual([])
    expect(session.getSnapshot().stage.type).toBe('learn')
    expect(session.update(doneAt + finalSpeechMs + 800)).toEqual([])
    expect(session.update(doneAt + finalSpeechMs + 800 + TIMING.learnAdvanceMs)).toEqual([
      { kind: 'say', text: lessonJson.practice.tasks[0]!.speech },
    ])
    expect(session.getSnapshot().stage.type).toBe('practice')
  })
  it('玩环节收尾语音没读完不进入认，没有语音回调时靠兜底时长推进', () => {
    const session = new LessonSession(makeLesson())
    session.start(0)
    for (let i = 0; i < (lessonJson.play.goal ?? 3); i++) session.dispatch({ type: 'playStep' }, 1)
    const doneSpeech = lessonJson.play.doneSpeech ?? lessonJson.char
    expect(session.update(2)).toEqual([])
    expect(session.update(2 + TIMING.playAdvanceMs)).toEqual([])
    expect(session.getSnapshot().stage.type).toBe('play')

    const fallbackAt = 1 + estimateSpeechMs(doneSpeech) + 800
    expect(session.update(fallbackAt)).toEqual([])
    expect(session.update(fallbackAt + TIMING.playAdvanceMs)).toEqual([
      { kind: 'say', text: LEARN_INTRO_SPEECH },
    ])
    expect(session.getSnapshot().stage.type).toBe('learn')
  })

  it('认环节整句语音没读完不散开，读完并展示够最短时长才提醒拖字', () => {
    const session = new LessonSession(makeLesson())
    const learnAt = reachLearn(session, 0)
    const learn = session.getSnapshot().stage
    session.update(learnAt)
    session.dispatch({ type: 'speechEnd' }, learnAt + 1)
    session.dispatch({ type: 'learnWritingDone' }, learnAt + 2)
    const sentenceAt = learnAt + 2
    expect(stageState<LearnState>(learn).phase).toBe('sentence')

    expect(session.update(sentenceAt + TIMING.learnSentenceMs)).toEqual([])
    expect(session.update(sentenceAt + estimateSpeechMs(LEARN_SENTENCE_SPEECH))).toEqual([])
    expect(stageState<LearnState>(learn).phase).toBe('sentence')

    expect(session.dispatch({ type: 'speechEnd' }, sentenceAt + estimateSpeechMs(LEARN_SENTENCE_SPEECH))).toEqual([])
    expect(session.update(sentenceAt + estimateSpeechMs(LEARN_SENTENCE_SPEECH) + 1)).toEqual([
      { kind: 'say', text: LEARN_DRAG_SPEECH },
    ])
    expect(stageState<LearnState>(learn).phase).toBe('scatter')
  })

  it('练答对语音没读完不切下一题，读完后也要停够 chooseRoundMs', () => {
    const session = new LessonSession(makeLesson(), { random: () => 0.5 })
    const time0 = reachPractice(session)
    const practice = session.getSnapshot().stage
    const { options } = stageState<PracticeState>(practice)
    session.dispatch({ type: 'choose', index: options.indexOf('苹') }, time0)
    expect(stageState<PracticeState>(practice).phase).toBe('correct')

    expect(session.update(time0 + TIMING.chooseRoundMs + 100)).toEqual([])
    expect(stageState<PracticeState>(practice).round).toBe(0)

    const speechEndAt = time0 + 1000
    expect(session.dispatch({ type: 'speechEnd' }, speechEndAt)).toEqual([])
    expect(session.update(speechEndAt)).toEqual([
      { kind: 'say', text: lessonJson.practice.tasks[1]!.speech },
    ])
    expect(stageState<PracticeState>(practice).round).toBe(1)

    // 提前读完点评时，也要停够最短反馈时长再切题
    const { options: nextOptions } = stageState<PracticeState>(practice)
    session.dispatch({ type: 'choose', index: nextOptions.indexOf('苹') }, speechEndAt + 1)
    expect(session.dispatch({ type: 'speechEnd' }, speechEndAt + 2)).toEqual([])
    expect(session.update(speechEndAt + 1 + TIMING.chooseRoundMs - 1)).toEqual([])
    expect(stageState<PracticeState>(practice).round).toBe(1)
    expect(session.update(speechEndAt + 1 + TIMING.chooseRoundMs)).toEqual([
      { kind: 'say', text: lessonJson.practice.tasks[2]!.speech },
    ])
    expect(stageState<PracticeState>(practice).round).toBe(2)
  })

  it('写完成语音没读完不进入说，没有语音回调时靠兜底时长推进', () => {
    const session = new LessonSession(makeLesson())
    const writeAt = reachWrite(session)
    const write = session.getSnapshot().stage
    completeWrite(session, writeAt)
    expect(stageState<WriteState>(write).done).toBe(true)

    expect(session.update(writeAt + TIMING.writeAdvanceMs)).toEqual([])
    expect(session.getSnapshot().stage.type).toBe('write')

    const doneLine = lessonJson.write.doneLine ?? '全都写对啦'
    const fallbackAt = writeAt + estimateSpeechMs(doneLine) + 800
    expect(session.update(fallbackAt)).toEqual([])
    expect(session.update(fallbackAt + TIMING.writeAdvanceMs)).toEqual([
      { kind: 'say', text: lessonJson.speak.speech },
    ])
    expect(session.getSnapshot().stage.type).toBe('speak')
  })

})
