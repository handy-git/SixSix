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
  for (let i = 0; i < (lessonJson.play.apples ?? 3); i++) session.dispatch({ type: 'playTap' }, now)
  session.update(now)
  const learnAt = now + TIMING.playAdvanceMs
  session.update(learnAt)
  return learnAt
}

/** 走完“玩、认”，停在“练”环节开头 */
function reachPractice(session: LessonSession, now = 0): number {
  const learnAt = reachLearn(session, now)
  const talkAt = learnAt + TIMING.introAssembleMs
  session.update(talkAt)
  session.dispatch({ type: 'speechEnd' }, talkAt + 1)
  const nextAt = talkAt + 2
  session.dispatch({ type: 'next' }, nextAt)
  return nextAt
}

/** 走完“玩、认、练”，停在“写”环节开头 */
function reachWrite(session: LessonSession, now = 0): number {
  let time = reachPractice(session, now)
  for (let round = 0; round < lessonJson.practice.tasks.length; round++) {
    const practice = session.getSnapshot().stage
    const { options } = stageState<PracticeState>(practice)
    const right = options.indexOf('苹')
    session.dispatch({ type: 'choose', index: right }, time)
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
  session.update(writeAt)
  const speakAt = writeAt + TIMING.writeAdvanceMs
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

    expect(session.dispatch({ type: 'playTap' }, 1)).toEqual([
      { kind: 'sfx', name: 'pop' },
      { kind: 'say', text: '苹' },
    ])
    expect(session.dispatch({ type: 'playTap' }, 2)).toEqual([
      { kind: 'sfx', name: 'pop' },
      { kind: 'say', text: '苹' },
    ])
    expect(session.dispatch({ type: 'playTap' }, 3)).toEqual([
      { kind: 'sfx', name: 'strokeDone' },
      { kind: 'say', text: lessonJson.play.doneSpeech },
    ])
    expect(stageState<PlayState>(play)).toEqual({ taps: 3, total: 3, done: true })
    expect(session.dispatch({ type: 'playTap' }, 4)).toEqual([])
    expect(play.stars()).toBeNull()

    expect(session.update(5)).toEqual([])
    expect(session.update(5 + TIMING.playAdvanceMs)).toEqual([])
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

    for (let i = 0; i < (lessonJson.play.apples ?? 3); i++) session.dispatch({ type: 'playTap' }, 1)
    session.update(2)
    const learnAt = 2 + TIMING.playAdvanceMs
    session.update(learnAt)
    expect(session.getSnapshot()).toMatchObject({ index: 1, stepIndex: 1, stage: { type: 'learn' } })

    const talkAt = learnAt + TIMING.introAssembleMs
    expect(session.dispatch({ type: 'next' }, talkAt - 1)).toEqual([])
    expect(session.update(talkAt)).toEqual([{ kind: 'say', text: lessonJson.learn.speech }])
    expect(stageState<LearnState>(session.getSnapshot().stage).phase).toBe('talking')
    session.dispatch({ type: 'speechEnd' }, talkAt + 1)
    expect(stageState<LearnState>(session.getSnapshot().stage).phase).toBe('ready')

    let time = talkAt + 2
    expect(session.dispatch({ type: 'next' }, time)).toEqual([
      { kind: 'say', text: lessonJson.practice.tasks[0]!.speech },
    ])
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
        expect(session.dispatch({ type: 'choose', index: wrong }, time)).toEqual([{ kind: 'sfx', name: 'wrong' }])
        expect(stageState<PracticeState>(practice)).toMatchObject({ mistakes: 1, wrongIndex: wrong })
        expect(session.dispatch({ type: 'choose', index: wrong }, time + 1)).toEqual([{ kind: 'sfx', name: 'wrong' }])
        session.update(time + 1 + TIMING.wrongResetMs)
        expect(stageState<PracticeState>(practice).wrongIndex).toBeNull()
        time += 1 + TIMING.wrongResetMs
      }
      expect(session.dispatch({ type: 'choose', index: right }, time)).toEqual([{ kind: 'sfx', name: 'correct' }])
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

    expect(session.update(writeAt)).toEqual([])
    const speakAt = writeAt + TIMING.writeAdvanceMs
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

    const resultEffects = session.dispatch({ type: 'next' }, speakAt + 9)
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
      time += TIMING.chooseRoundMs
      if (round + 1 < tasks.length) {
        expect(session.update(time)).toEqual([{ kind: 'say', text: tasks[round + 1]!.speech }])
      } else {
        expect(session.update(time)).toEqual([])
      }
    }
    expect(stageState<PracticeState>(practice).phase).toBe('done')
  })

  it('认、说环节完成后靠自动推进进入下一步', () => {
    const session = new LessonSession(makeLesson())
    const learnAt = reachLearn(session, 0)
    const talkAt = learnAt + TIMING.introAssembleMs
    session.update(talkAt)
    session.dispatch({ type: 'speechEnd' }, talkAt + 1)
    const learnDoneAt = talkAt + 2
    session.update(learnDoneAt)
    expect(session.getSnapshot().stage.type).toBe('learn')
    session.update(learnDoneAt + TIMING.learnAdvanceMs)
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

  it('没有语音时认字环节靠超时也能推进', () => {
    const session = new LessonSession(makeLesson())
    const learnAt = reachLearn(session, 0)
    const talkAt = learnAt + TIMING.introAssembleMs
    session.update(talkAt)
    expect(session.getSnapshot().stage.isDone()).toBe(false)
    // 没有语音引擎时按字数估算朗读时长，超时后自动进入 ready
    session.update(talkAt + estimateSpeechMs(lessonJson.learn.speech) + 900)
    expect(session.getSnapshot().stage.isDone()).toBe(true)
  })
})