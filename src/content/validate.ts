import type { HanziStrokeData, LessonContent, StrokePoint, WordItem } from './types'
import { STAGE_TYPES } from './types'

/** 内容文件写错时抛出这个错，信息里带上出错的字段路径 */
export class ContentError extends Error {
  constructor(message: string) {
    super(`内容文件有误: ${message}`)
    this.name = 'ContentError'
  }
}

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
  return { strokes, medians }
}

function assertWords(value: unknown, where: string): WordItem[] {
  return list(value, where).map((w, i) => ({
    text: str(obj(w, `${where}[${i}]`).text, `${where}[${i}].text`),
  }))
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

  if (stages.length !== STAGE_TYPES.length || stages.some((stage, index) => stage !== STAGE_TYPES[index])) {
    throw new ContentError(`lesson.stages 必须固定为 ${STAGE_TYPES.join(' → ')}`)
  }

  const strokeNames = write.strokeNames == null ? undefined : assertWordsLike(write.strokeNames, 'lesson.write.strokeNames')

  if (play.apples != null && play.apples > 3) {
    throw new ContentError('lesson.play.apples 目前最多支持 3 个苹果')
  }

  const distractors = (list(practice.distractors, 'lesson.practice.distractors') as unknown[]).map((d, i) => {
    const c = str(d, `lesson.practice.distractors[${i}]`)
    if (c === char) throw new ContentError(`lesson.practice.distractors[${i}] 不能是目标字本身`)
    return c
  })
  if (new Set(distractors).size !== distractors.length) {
    throw new ContentError('lesson.practice.distractors 不能有重复汉字')
  }
  if (practice.perRound > distractors.length + 1) {
    throw new ContentError('lesson.practice.perRound 不能超过干扰字数量加目标字')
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
      apples: play.apples == null ? undefined : int(play.apples, 'lesson.play.apples'),
    },
    learn: {
      line: str(learn.line, 'lesson.learn.line'),
      speech: str(learn.speech, 'lesson.learn.speech'),
      words: assertWords(learn.words, 'lesson.learn.words'),
    },
    practice: {
      line: str(practice.line, 'lesson.practice.line'),
      speech: str(practice.speech, 'lesson.practice.speech'),
      rounds: int(practice.rounds, 'lesson.practice.rounds'),
      perRound: int(practice.perRound, 'lesson.practice.perRound'),
      distractors,
    },
    write: {
      line: str(write.line, 'lesson.write.line'),
      doneLine: write.doneLine == null ? undefined : str(write.doneLine, 'lesson.write.doneLine'),
      strokeNames,
    },
    speak: {
      line: str(speak.line, 'lesson.speak.line'),
      speech: str(speak.speech, 'lesson.speak.speech'),
      pinyin: speak.pinyin == null ? undefined : str(speak.pinyin, 'lesson.speak.pinyin'),
      successLine: speak.successLine == null ? undefined : str(speak.successLine, 'lesson.speak.successLine'),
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
}
