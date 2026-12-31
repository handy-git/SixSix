import type {
  HanziStrokeData,
  LearnShape,
  LessonContent,
  PracticeTask,
  PracticeTaskKind,
  ShapePart,
  SpeakLevel,
  SpeakLevelKind,
  StrokePoint,
  WordItem,
} from './types'
import { STAGE_TYPES } from './types'

/** 内容文件写错时抛出这个错，信息里带上出错的字段路径 */
export class ContentError extends Error {
  constructor(message: string) {
    super(`内容文件有误: ${message}`)
    this.name = 'ContentError'
  }
}

const PRACTICE_TASK_KINDS: readonly PracticeTaskKind[] = ['listen', 'picture', 'shape']
const SPEAK_LEVEL_KINDS: readonly SpeakLevelKind[] = ['char', 'word', 'sentence']

function obj(value: unknown, where: string): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new ContentError(`${where} 应该是对象`)
  }
  return value as Record<string, unknown>
}

function str(value: unknown, where: string): string {
  if (typeof value !== 'string' || value.length === 0) throw new ContentError(`${where} 应该是非空字符串`)
  return value
}

function optionalStr(value: unknown, where: string): string | undefined {
  return value == null ? undefined : str(value, where)
}

function num(value: unknown, where: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) throw new ContentError(`${where} 应该是数字`)
  return value
}

function int(value: unknown, where: string): number {
  const n = num(value, where)
  if (!Number.isInteger(n) || n <= 0) throw new ContentError(`${where} 应该是正整数`)
  return n
}

function list(value: unknown, where: string): unknown[] {
  if (!Array.isArray(value) || value.length === 0) throw new ContentError(`${where} 应该是非空数组`)
  return value
}

function strList(value: unknown, where: string): string[] {
  return list(value, where).map((s, i) => str(s, `${where}[${i}]`))
}

export function assertHanzi(value: unknown, char: string): HanziStrokeData {
  const data = obj(value, `hanzi/${char}`)
  const strokes = list(data.strokes, `${char}.strokes`).map((s, i) => str(s, `${char}.strokes[${i}]`))
  const medians = list(data.medians, `${char}.medians`).map((m, i) =>
    list(m, `${char}.medians[${i}]`).map((p, j) => {
      const pair = list(p, `${char}.medians[${i}][${j}]`)
      const point: StrokePoint = [
        num(pair[0], `${char}.medians[${i}][${j}][0]`),
        num(pair[1], `${char}.medians[${i}][${j}][1]`),
      ]
      return point
    }),
  )
  if (strokes.length !== medians.length) {
    throw new ContentError(`${char} 有 ${strokes.length} 笔轮廓但有 ${medians.length} 条骨架线`)
  }
  return {
    strokes,
    medians,
    radStrokes: assertRadStrokes(data.radStrokes),
  }
}

function assertWords(value: unknown, where: string): WordItem[] {
  return list(value, where).map((w, i) => ({
    text: str(obj(w, `${where}[${i}]`).text, `${where}[${i}].text`),
  }))
}

function assertRadStrokes(value: unknown): number[] | null {
  if (value == null) return null
  if (!Array.isArray(value)) throw new ContentError('radStrokes 应该是数组')
  return value.map((n, i) => {
    if (typeof n !== 'number' || !Number.isInteger(n) || n < 0) {
      throw new ContentError(`radStrokes[${i}] 应该是非负整数`)
    }
    return n
  })
}

function assertShape(value: unknown, where: string): LearnShape {
  const shape = obj(value, where)
  const parts = list(shape.parts, `${where}.parts`).map((p, i): ShapePart => {
    const part = obj(p, `${where}.parts[${i}]`)
    if (part.radical != null && typeof part.radical !== 'boolean') {
      throw new ContentError(`${where}.parts[${i}].radical 应该是布尔值`)
    }
    return {
      text: str(part.text, `${where}.parts[${i}].text`),
      name: str(part.name, `${where}.parts[${i}].name`),
      radical: part.radical === true ? true : undefined,
    }
  })
  const rawGroups = list(shape.groups, `${where}.groups`)
  if (rawGroups.length > 3) throw new ContentError(`${where}.groups 最多 3 组`)
  const groups = rawGroups.map((group, i) =>
    list(group, `${where}.groups[${i}]`).map((n, j) => {
      if (typeof n !== 'number' || !Number.isInteger(n) || n < 0) {
        throw new ContentError(`${where}.groups[${i}][${j}] 应该是非负整数`)
      }
      return n
    }),
  )
  return { tip: str(shape.tip, `${where}.tip`), parts, groups }
}

function assertPracticeTask(value: unknown, where: string, char: string): PracticeTask {
  const task = obj(value, where)
  const kind = str(task.kind, `${where}.kind`)
  if (!(PRACTICE_TASK_KINDS as readonly string[]).includes(kind)) {
    throw new ContentError(`${where}.kind 是未知题型 "${kind}"，可用: ${PRACTICE_TASK_KINDS.join('/')}`)
  }
  const distractors = strList(task.distractors, `${where}.distractors`)
  for (const [i, d] of distractors.entries()) {
    if (d === char) throw new ContentError(`${where}.distractors[${i}] 不能是目标字本身`)
  }
  if (new Set(distractors).size !== distractors.length) {
    throw new ContentError(`${where}.distractors 不能有重复汉字`)
  }
  return {
    kind: kind as PracticeTaskKind,
    line: str(task.line, `${where}.line`),
    speech: str(task.speech, `${where}.speech`),
    distractors,
  }
}

function assertSpeakLevel(value: unknown, where: string): SpeakLevel {
  const level = obj(value, where)
  const kind = str(level.kind, `${where}.kind`)
  if (!(SPEAK_LEVEL_KINDS as readonly string[]).includes(kind)) {
    throw new ContentError(`${where}.kind 是未知级别 "${kind}"，可用: ${SPEAK_LEVEL_KINDS.join('/')}`)
  }
  return {
    kind: kind as SpeakLevelKind,
    text: str(level.text, `${where}.text`),
    pinyin: optionalStr(level.pinyin, `${where}.pinyin`),
    line: str(level.line, `${where}.line`),
    speech: str(level.speech, `${where}.speech`),
    accept: level.accept == null ? undefined : strList(level.accept, `${where}.accept`),
  }
}

export function assertLesson(value: unknown): LessonContent {
  const lesson = obj(value, 'lesson')
  const char = str(lesson.char, 'lesson.char')
  if ([...char].length !== 1) throw new ContentError(`lesson.char 应该是单个汉字，收到 "${char}"`)

  const play = obj(lesson.play, 'lesson.play')
  const map = obj(lesson.map, 'lesson.map')
  const learn = obj(lesson.learn, 'lesson.learn')
  const practice = obj(lesson.practice, 'lesson.practice')
  const write = obj(lesson.write, 'lesson.write')
  const speak = obj(lesson.speak, 'lesson.speak')
  const result = obj(lesson.result, 'lesson.result')

  const stages = list(lesson.stages, 'lesson.stages').map((s, i) => {
    const type = str(s, `lesson.stages[${i}]`)
    if (!(STAGE_TYPES as readonly string[]).includes(type)) {
      throw new ContentError(`lesson.stages[${i}] 是未知环节 "${type}"，可用: ${STAGE_TYPES.join('/')}`)
    }
    return type as LessonContent['stages'][number]
  })
  const expectedStages = [...STAGE_TYPES]
  const inOrder =
    stages.length === expectedStages.length && stages.every((stage, i) => stage === expectedStages[i])
  if (!inOrder) {
    throw new ContentError(`lesson.stages 必须固定为 ${STAGE_TYPES.join(' → ')}`)
  }

  const strokeNames = write.strokeNames == null ? undefined : assertWordsLike(write.strokeNames, 'lesson.write.strokeNames')

  const goal = play.goal == null ? undefined : int(play.goal, 'lesson.play.goal')
  if (goal != null && (goal < 1 || goal > 6)) {
    throw new ContentError('lesson.play.goal 必须是 1–6 的整数')
  }

  const sentence = str(learn.sentence, 'lesson.learn.sentence')
  const sentenceLength = [...sentence].length
  if (!/^[\u4e00-\u9fff]+$/.test(sentence) || sentenceLength < 4 || sentenceLength > 6) {
    throw new ContentError(`lesson.learn.sentence 必须是 4–6 个汉字，收到 "${sentence}"`)
  }
  if (!sentence.includes(char)) {
    throw new ContentError(`lesson.learn.sentence 必须包含目标字「${char}」`)
  }

  const perRound = int(practice.perRound, 'lesson.practice.perRound')
  const tasks = list(practice.tasks, 'lesson.practice.tasks').map((task, i) =>
    assertPracticeTask(task, `lesson.practice.tasks[${i}]`, char),
  )
  for (const [i, task] of tasks.entries()) {
    if (perRound > task.distractors.length + 1) {
      throw new ContentError(
        `lesson.practice.perRound 是 ${perRound}，超过 lesson.practice.tasks[${i}].distractors 的干扰字数量加目标字`,
      )
    }
  }

  return {
    id: str(lesson.id, 'lesson.id'),
    char,
    pinyin: str(lesson.pinyin, 'lesson.pinyin'),
    map: {
      line: str(map.line, 'lesson.map.line'),
      lockedLine: str(map.lockedLine, 'lesson.map.lockedLine'),
      ariaLabel: str(map.ariaLabel, 'lesson.map.ariaLabel'),
    },
    play: {
      line: str(play.line, 'lesson.play.line'),
      speech: str(play.speech, 'lesson.play.speech'),
      goal,
      doneSpeech: optionalStr(play.doneSpeech, 'lesson.play.doneSpeech'),
    },
    learn: {
      line: str(learn.line, 'lesson.learn.line'),
      speech: str(learn.speech, 'lesson.learn.speech'),
      sentence,
      doneSpeech: optionalStr(learn.doneSpeech, 'lesson.learn.doneSpeech'),
      words: assertWords(learn.words, 'lesson.learn.words'),
      shape: learn.shape == null ? undefined : assertShape(learn.shape, 'lesson.learn.shape'),
      meaning: optionalStr(learn.meaning, 'lesson.learn.meaning'),
    },
    practice: {
      perRound,
      tasks,
    },
    write: {
      line: str(write.line, 'lesson.write.line'),
      speech: optionalStr(write.speech, 'lesson.write.speech'),
      doneLine: optionalStr(write.doneLine, 'lesson.write.doneLine'),
      strokeNames,
    },
    speak: {
      speech: str(speak.speech, 'lesson.speak.speech'),
      levels: list(speak.levels, 'lesson.speak.levels').map((level, i) =>
        assertSpeakLevel(level, `lesson.speak.levels[${i}]`),
      ),
      successLine: optionalStr(speak.successLine, 'lesson.speak.successLine'),
    },
    result: {
      line: str(result.line, 'lesson.result.line'),
      speech: str(result.speech, 'lesson.result.speech'),
    },
    stages,
  }
}

function assertWordsLike(value: unknown, where: string): string[] {
  return list(value, where).map((s, i) => str(s, `${where}[${i}]`))
}

/** 课时内容和笔画数据要能对上 */
export function assertLessonMatchesHanzi(lesson: LessonContent, hanzi: HanziStrokeData): void {
  const names = lesson.write.strokeNames
  if (names && names.length !== hanzi.strokes.length) {
    throw new ContentError(
      `lesson.write.strokeNames 有 ${names.length} 项，但「${lesson.char}」有 ${hanzi.strokes.length} 笔`,
    )
  }
  for (const word of lesson.learn.words) {
    if (!word.text.includes(lesson.char)) {
      throw new ContentError(`lesson.learn.words 里的 "${word.text}" 不包含目标字「${lesson.char}」`)
    }
  }
  const shape = lesson.learn.shape
  if (shape) {
    const total = hanzi.strokes.length
    const seen = new Set<number>()
    for (const group of shape.groups) {
      for (const index of group) {
        if (index >= total) {
          throw new ContentError(`lesson.learn.shape.groups 里的笔画下标 ${index} 超出「${lesson.char}」的 ${total} 笔`)
        }
        if (seen.has(index)) {
          throw new ContentError(`lesson.learn.shape.groups 里的笔画下标 ${index} 重复了`)
        }
        seen.add(index)
      }
    }
    if (seen.size !== total) {
      throw new ContentError(`lesson.learn.shape.groups 需要覆盖「${lesson.char}」的全部 ${total} 笔`)
    }
  }
}