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
  type ChooseState,
  type Stage,
  type TraceState,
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

/** 走完初识环节，停在书写环节开头 */
function reachTrace(session: LessonSession, now = 0): void {
  session.start(now)
  session.update(now + TIMING.introAssembleMs)
  session.dispatch({ type: 'speechEnd' }, now + TIMING.introAssembleMs)
  session.dispatch({ type: 'next' }, now + TIMING.introAssembleMs)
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
  it('按内容里的环节顺序走完整节课', () => {
    const finished: number[] = []
    const session = new LessonSession(makeLesson(), {
      onFinished: (stars) => finished.push(stars),
      random: () => 0.5,
    })
    expect(session.getSnapshot().stage.type).toBe('intro')
    expect(session.start(0)).toEqual([])

    // 初识：还没朗读完时点下一步无效
    expect(session.dispatch({ type: 'next' }, 100)).toEqual([])
    expect(session.update(TIMING.introAssembleMs)).toEqual([{ kind: 'say', text: lessonJson.intro.speech }])
    expect(session.dispatch({ type: 'next' }, TIMING.introAssembleMs + 1)).toEqual([])
    session.dispatch({ type: 'speechEnd' }, TIMING.introAssembleMs + 2)
    expect(session.getSnapshot().stage.isDone()).toBe(true)

    // 进入书写，朗读第一笔
    expect(session.dispatch({ type: 'next' }, TIMING.introAssembleMs + 3)).toEqual([{ kind: 'say', text: '第一笔，横' }])
    expect(session.getSnapshot()).toMatchObject({ index: 1, stage: { type: 'trace' } })

    // 写第一笔：先起错两次（两次失误是两颗星），再写完
    const trace = session.getSnapshot().stage
    expect(session.dispatch({ type: 'traceStart', point: [0, 0] }, 10)).toEqual([{ kind: 'sfx', name: 'wrong' }])
    expect(stageState<TraceState>(trace)).toMatchObject({ mistakes: 1, wrongTick: 1 })
    session.dispatch({ type: 'traceEnd' }, 11)
    expect(session.dispatch({ type: 'traceStart', point: [20, 20] }, 11)).toEqual([{ kind: 'sfx', name: 'wrong' }])
    expect(stageState<TraceState>(trace)).toMatchObject({ mistakes: 2, wrongTick: 2 })
    session.dispatch({ type: 'traceEnd' }, 11)
    expect(session.dispatch({ type: 'traceStart', point: medians[0]![0]! }, 12)).toEqual([])
    for (const p of medians[0]!.slice(1)) session.dispatch({ type: 'traceMove', point: p }, 13)
    expect(stageState<TraceState>(trace)).toMatchObject({ strokeIndex: 1, completed: 1, strokeDoneTick: 1 })
    expect(session.dispatch({ type: 'traceEnd' }, 14)).toEqual([])

    // 写完剩下两笔
    for (const stroke of medians.slice(1)) {
      session.dispatch({ type: 'traceStart', point: stroke[0]! }, 20)
      for (const p of stroke.slice(1)) session.dispatch({ type: 'traceMove', point: p }, 21)
    }
    expect(stageState<TraceState>(trace)).toMatchObject({ done: true, completed: 3, strokeDoneTick: 3 })
    expect(trace.stars()).toBe(2)

    // 写完后到点自动进入认字
    expect(session.update(1000)).toEqual([])
    expect(session.update(1000 + TIMING.traceAdvanceMs).map((e) => e.kind)).toEqual(['say'])
    expect(session.getSnapshot()).toMatchObject({ index: 2, stage: { type: 'choose' } })

    // 三轮认字：先点错一次，再全部答对
    const choose = session.getSnapshot().stage
    for (let round = 0; round < lessonJson.choose.rounds; round++) {
      const { options } = stageState<ChooseState>(choose)
      expect(options).toHaveLength(lessonJson.choose.perRound)
      expect(new Set(options).size).toBe(options.length)
      const right = options.indexOf('大')
      const wrong = (right + 1) % options.length
      const base = 2000 + round * 1000
      if (round === 0) {
        expect(session.dispatch({ type: 'choose', index: wrong }, base)).toEqual([{ kind: 'sfx', name: 'wrong' }])
        expect(stageState<ChooseState>(choose)).toMatchObject({ mistakes: 1, wrongIndex: wrong })
        // 再点错一次：两次失误是两颗星
        expect(session.dispatch({ type: 'choose', index: wrong }, base + 1)).toEqual([{ kind: 'sfx', name: 'wrong' }])
        expect(session.update(base + 1 + TIMING.wrongResetMs)).toEqual([])
        expect(stageState<ChooseState>(choose).wrongIndex).toBeNull()
      }
      expect(session.dispatch({ type: 'choose', index: right }, base + 1)).toEqual([{ kind: 'sfx', name: 'correct' }])
      session.update(base + 1 + TIMING.chooseRoundMs)
    }
    expect(stageState<ChooseState>(choose).phase).toBe('done')
    expect(choose.stars()).toBe(2)
    // 环节在上一帧已判定完成，再过一帧到点即进入结算
    expect(session.update(9000).map((e) => e.kind)).toEqual(['sfx', 'say'])

    // 结算：星星取各环节平均
    expect(session.getSnapshot()).toMatchObject({ index: 3, stage: { type: 'result' } })
    expect(stageState<{ stars: number }>(session.getSnapshot().stage).stars).toBe(2)

    // 最后一步触发完成
    expect(finished).toEqual([])
    session.dispatch({ type: 'next' }, 9999)
    expect(session.getSnapshot().finished).toBe(true)
    expect(finished).toEqual([2])
  })

  it('replay 回到第一个环节并清空计分', () => {
    const session = new LessonSession(makeLesson(), { random: () => 0.1 })
    reachTrace(session)
    expect(session.getSnapshot().index).toBe(1)
    session.dispatch({ type: 'replay' }, 5000)
    expect(session.getSnapshot()).toMatchObject({ index: 0, finished: false, stage: { type: 'intro' } })
  })

  it('久不落笔会自动请求演示笔顺，落笔后重新计时', () => {
    const session = new LessonSession(makeLesson())
    reachTrace(session, 0)
    const trace = session.getSnapshot().stage
    // 书写环节是在 assemble 毫秒时进入的，从那一刻开始计空闲时间
    const entered = TIMING.introAssembleMs
    session.update(entered + TRACE_OPTIONS.idleHintMs - 1)
    expect(stageState<TraceState>(trace).hintTick).toBe(0)
    session.update(entered + TRACE_OPTIONS.idleHintMs)
    expect(stageState<TraceState>(trace).hintTick).toBe(1)

    session.dispatch({ type: 'traceStart', point: medians[0]![0]! }, entered + 6000)
    session.update(entered + 6000 + TRACE_OPTIONS.idleHintMs - 1)
    expect(stageState<TraceState>(trace).hintTick).toBe(1)
  })

  it('没有语音时初识环节靠超时也能推进', () => {
    const session = new LessonSession(makeLesson())
    session.start(0)
    session.update(TIMING.introAssembleMs)
    expect(session.getSnapshot().stage.isDone()).toBe(false)
    session.update(TIMING.introAssembleMs + 5000)
    expect(session.getSnapshot().stage.isDone()).toBe(true)
  })
})
