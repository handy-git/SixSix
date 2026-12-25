import { describe, expect, it } from 'vitest'
import hanziJson from '../../public/content/hanzi/u5927.json'
import lessonJson from '../../public/content/lessons/da.json'
import { assertHanzi, assertLesson } from '@/content/validate'
import type { LoadedLesson } from '@/content/types'
import {
  LessonSession,
  TIMING,
  TRACE_OPTIONS,
  TraceLogic,
  ordinal,
  starsForMistakes,
  type LearnState,
  type PlayState,
  type PracticeState,
  type SpeakState,
  type Stage,
  type WriteState,
  type Vec2,
} from './index'

type Point = Vec2

const hanzi = assertHanzi(hanziJson, '大')
const medians: Point[][] = hanzi.medians
const stageState = <T>(stage: Stage<unknown>): T => stage.getState() as T

/** 沿着一条骨架线从起点写到终点 */
function writeStroke(logic: TraceLogic, points: readonly Point[]): void {
  logic.begin(points[0]!)
  for (const p of points.slice(1)) logic.moveTo(p)
  logic.end()
}

function makeLesson(): LoadedLesson {
  return { content: assertLesson(lessonJson), hanzi }
}

/** 点完三笔，停在“认”环节开头 */
function reachLearn(session: LessonSession, now = 0): number {
  session.start(now)
  for (let i = 0; i < 3; i++) session.dispatch({ type: 'playTap' }, now)
  session.update(now)
  const learnAt = now + TIMING.playAdvanceMs
  session.update(learnAt)
  return learnAt
}

/** 走完“玩、认、练”，停在“写”环节开头 */
function reachWrite(session: LessonSession, now = 0): number {
  const learnAt = reachLearn(session, now)
  const talkAt = learnAt + TIMING.introAssembleMs
  session.update(talkAt)
  session.dispatch({ type: 'speechEnd' }, talkAt + 1)
  let time = talkAt + 2
  session.dispatch({ type: 'next' }, time)

  for (let round = 0; round < lessonJson.practice.rounds; round++) {
    const practice = session.getSnapshot().stage
    const { options } = stageState<PracticeState>(practice)
    const right = options.indexOf('大')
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
  for (const stroke of medians) {
    session.dispatch({ type: 'traceStart', point: stroke[0]! }, writeAt)
    for (const point of stroke.slice(1)) session.dispatch({ type: 'traceMove', point }, writeAt)
  }
  session.update(writeAt)
  const speakAt = writeAt + TIMING.traceAdvanceMs
  session.update(speakAt)
  return speakAt
}

describe('TraceLogic', () => {
  it('沿着骨架线写完第一笔后进入下一笔', () => {
    const logic = new TraceLogic(medians, TRACE_OPTIONS)
    const first = medians[0]!
    expect(logic.begin(first[0]!)).toBe('started')
    for (const p of first.slice(1)) logic.moveTo(p)
    expect(logic.strokeIndex).toBe(1)
    expect(logic.finished).toBe(false)
    expect(logic.tracing).toBe(false)
  })

  it('起点离得太远算起笔错误，且不推进进度', () => {
    const logic = new TraceLogic(medians, TRACE_OPTIONS)
    expect(logic.begin([900, 900])).toBe('wrong-start')
    expect(logic.mistakes).toBe(1)
    expect(logic.progress).toBe(0)
    expect(logic.moveTo(medians[0]!.at(-1)!)).toBe(false)
    expect(logic.strokeIndex).toBe(0)
  })

  it('直的笔画快速一笔划过也算写到', () => {
    const logic = new TraceLogic(medians, TRACE_OPTIONS)
    const first = medians[0]!
    expect(logic.begin(first[0]!)).toBe('started')
    expect(logic.moveTo(first.at(-1)!)).toBe(true)
    expect(logic.strokeIndex).toBe(1)
  })

  it('弯的笔画直线划过不算写完', () => {
    const logic = new TraceLogic(medians, TRACE_OPTIONS)
    const second = medians[1]!
    logic.strokeIndex = 1
    logic.begin(second[0]!)
    expect(logic.moveTo(second.at(-1)!)).toBe(false)
    expect(logic.strokeIndex).toBe(1)
    expect(logic.progress).toBeGreaterThan(0)
    expect(logic.progress).toBeLessThan(1)
  })

  it('收笔要写到位：写到一半松手不算完', () => {
    const logic = new TraceLogic(medians, TRACE_OPTIONS)
    const first = medians[0]!
    logic.begin(first[0]!)
    expect(logic.moveTo(first[3]!)).toBe(false)
    expect(logic.strokeIndex).toBe(0)
    expect(logic.progress).toBeGreaterThan(0.5)
    expect(logic.moveTo(first.at(-1)!)).toBe(true)
  })

  it('写到笔画之外不会吃掉骨架点', () => {
    const logic = new TraceLogic(medians, TRACE_OPTIONS)
    const first = medians[0]!
    logic.begin(first[0]!)
    const atStart = logic.progress
    logic.moveTo([first[0]![0], first[0]![1] + 400])
    expect(logic.progress).toBe(atStart)
  })

  it('抬笔后可以从断点接着写，离断点太远则算错', () => {
    const logic = new TraceLogic(medians, TRACE_OPTIONS)
    const first = medians[0]!
    logic.begin(first[0]!)
    logic.moveTo(first[2]!)
    const halfway = logic.progress
    expect(halfway).toBeGreaterThan(0)
    expect(halfway).toBeLessThan(1)
    logic.end()

    expect(logic.begin([0, 0])).toBe('wrong-start')
    expect(logic.progress).toBe(halfway)

    expect(logic.begin(first[3]!)).toBe('resumed')
    logic.moveTo(first.at(-1)!)
    expect(logic.strokeIndex).toBe(1)
  })

  it('进度按弧长单调递增，写完为 1', () => {
    const logic = new TraceLogic(medians, TRACE_OPTIONS)
    const second = medians[1]!
    logic.strokeIndex = 1
    logic.begin(second[0]!)
    let previous = 0
    for (const p of second.slice(1)) {
      if (logic.moveTo(p)) break
      expect(logic.progress).toBeGreaterThanOrEqual(previous)
      previous = logic.progress
    }
    // 最后一下移动写完了这一笔，进度随即切到下一笔
    expect(logic.strokeIndex).toBe(2)
    expect(logic.progress).toBe(0)
  })

  it('按笔顺写完三笔后整字完成', () => {
    const logic = new TraceLogic(medians, TRACE_OPTIONS)
    for (const stroke of medians) writeStroke(logic, stroke)
    expect(logic.finished).toBe(true)
    expect(logic.strokeIndex).toBe(3)
    expect(logic.begin(medians[0]![0]!)).toBe('ignored')
  })

  it('只有一个骨架点的笔画落笔即完成', () => {
    const logic = new TraceLogic([[[100, 100]]], TRACE_OPTIONS)
    expect(logic.begin([100, 100])).toBe('finished')
    expect(logic.finished).toBe(true)
  })
})

describe('计分与序数', () => {
  it('失误越少星星越多', () => {
    expect([0, 1, 2, 3, 4, 9].map(starsForMistakes)).toEqual([3, 3, 2, 2, 1, 1])
  })

  it('序数读法', () => {
    expect([1, 2, 3, 12].map(ordinal)).toEqual(['第一', '第二', '第三', '第12'])
  })
})

describe('LessonSession', () => {
  it('play 三次 playTap 后自动进入 learn，且不计星', () => {
    const session = new LessonSession(makeLesson())
    expect(session.getSnapshot()).toMatchObject({ index: 0, stepIndex: 0, stepTotal: 5 })
    expect(session.start(0)).toEqual([{ kind: 'say', text: lessonJson.play.speech }])
    const play = session.getSnapshot().stage

    expect(session.dispatch({ type: 'playTap' }, 1)).toEqual([{ kind: 'sfx', name: 'pop' }])
    expect(session.dispatch({ type: 'playTap' }, 2)).toEqual([{ kind: 'sfx', name: 'pop' }])
    expect(session.dispatch({ type: 'playTap' }, 3)).toEqual([{ kind: 'sfx', name: 'strokeDone' }])
    expect(stageState<PlayState>(play)).toEqual({ taps: 3, total: 3, done: true, tapTick: 3 })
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

    for (let i = 0; i < 3; i++) session.dispatch({ type: 'playTap' }, 1)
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
    expect(session.dispatch({ type: 'next' }, time)).toEqual([{ kind: 'say', text: lessonJson.practice.speech }])
    expect(session.getSnapshot()).toMatchObject({ index: 2, stepIndex: 2, stage: { type: 'practice' } })

    const practice = session.getSnapshot().stage
    for (let round = 0; round < lessonJson.practice.rounds; round++) {
      const { options } = stageState<PracticeState>(practice)
      expect(options).toHaveLength(lessonJson.practice.perRound)
      expect(new Set(options).size).toBe(options.length)
      const right = options.indexOf('大')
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
    expect(session.update(time)).toEqual([{ kind: 'say', text: '第一笔，横' }])
    expect(session.getSnapshot()).toMatchObject({ index: 3, stepIndex: 3, stage: { type: 'write' } })

    const write = session.getSnapshot().stage
    const writeAt = time
    expect(session.dispatch({ type: 'traceStart', point: [0, 0] }, writeAt)).toEqual([{ kind: 'sfx', name: 'wrong' }])
    session.dispatch({ type: 'traceEnd' }, writeAt + 1)
    expect(session.dispatch({ type: 'traceStart', point: [20, 20] }, writeAt + 1)).toEqual([
      { kind: 'sfx', name: 'wrong' },
    ])
    session.dispatch({ type: 'traceEnd' }, writeAt + 2)
    for (const stroke of medians) {
      session.dispatch({ type: 'traceStart', point: stroke[0]! }, writeAt + 3)
      for (const point of stroke.slice(1)) session.dispatch({ type: 'traceMove', point }, writeAt + 3)
    }
    expect(stageState<WriteState>(write)).toMatchObject({ done: true, completed: 3, mistakes: 2 })
    expect(write.stars()).toBe(2)

    expect(session.update(writeAt)).toEqual([])
    const speakAt = writeAt + TIMING.traceAdvanceMs
    expect(session.update(speakAt)).toEqual([{ kind: 'say', text: lessonJson.speak.speech }])
    expect(session.getSnapshot()).toMatchObject({ index: 4, stepIndex: 4, stage: { type: 'speak' } })

    const speak = session.getSnapshot().stage
    expect(session.dispatch({ type: 'speakStart' }, speakAt + 1)).toEqual([])
    expect(stageState<SpeakState>(speak).phase).toBe('listening')
    expect(session.dispatch({ type: 'speakResult', matched: false }, speakAt + 2)).toEqual([
      { kind: 'sfx', name: 'wrong' },
    ])
    expect(stageState<SpeakState>(speak)).toMatchObject({ phase: 'prompt', wrongTick: 1 })
    session.dispatch({ type: 'speakStart' }, speakAt + 3)
    expect(session.dispatch({ type: 'speakResult', matched: true, transcript: '大' }, speakAt + 4)).toEqual([
      { kind: 'sfx', name: 'correct' },
      { kind: 'say', text: lessonJson.speak.successLine },
    ])
    expect(stageState<SpeakState>(speak)).toMatchObject({ phase: 'done', matched: true })
    expect(speak.stars()).toBeNull()

    const resultEffects = session.dispatch({ type: 'next' }, speakAt + 5)
    expect(resultEffects).toEqual([
      { kind: 'sfx', name: 'fanfare' },
      { kind: 'say', text: lessonJson.result.speech },
    ])
    expect(session.getSnapshot()).toMatchObject({ index: 5, stepIndex: 5, stepTotal: 5, stage: { type: 'result' } })
    expect(stageState<{ stars: number }>(session.getSnapshot().stage).stars).toBe(2)

    // 最后一步触发完成
    expect(finished).toEqual([])
    session.dispatch({ type: 'next' }, speakAt + 6)
    expect(session.getSnapshot().finished).toBe(true)
    expect(finished).toEqual([2])
  })

  it('speak 支持兜底完成且不阻断进入结算', () => {
    const session = new LessonSession(makeLesson())
    const speakAt = reachSpeak(session)
    const speak = session.getSnapshot().stage
    expect(session.dispatch({ type: 'speakFallback' }, speakAt + 1)).toEqual([{ kind: 'sfx', name: 'pop' }])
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
    session.update(entered + TRACE_OPTIONS.idleHintMs - 1)
    expect(stageState<WriteState>(write).hintTick).toBe(0)
    session.update(entered + TRACE_OPTIONS.idleHintMs)
    expect(stageState<WriteState>(write).hintTick).toBe(1)

    session.dispatch({ type: 'traceStart', point: medians[0]![0]! }, entered + 6000)
    session.update(entered + 6000 + TRACE_OPTIONS.idleHintMs - 1)
    expect(stageState<WriteState>(write).hintTick).toBe(1)
  })

  it('没有语音时认字环节靠超时也能推进', () => {
    const session = new LessonSession(makeLesson())
    const learnAt = reachLearn(session, 0)
    const talkAt = learnAt + TIMING.introAssembleMs
    session.update(talkAt)
    expect(session.getSnapshot().stage.isDone()).toBe(false)
    session.update(talkAt + 5000)
    expect(session.getSnapshot().stage.isDone()).toBe(true)
  })
})
