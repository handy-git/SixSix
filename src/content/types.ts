/** 一节课里的环节类型；新增玩法时在这里登记 */
export type StageType = 'play' | 'learn' | 'practice' | 'write' | 'speak' | 'result'

/**
 * hanzi-writer-data 的原始格式。
 * strokes 是每一笔的轮廓 SVG 路径，medians 是对应的骨架线；
 * 坐标为 1024 制、y 轴向上，字框范围 x/y ∈ [-124, 900]，中心在 (388, 388)。
 */
export interface HanziStrokeData {
  strokes: string[]
  medians: StrokePoint[][]
  radStrokes?: number[] | null
}

/** 字坐标系里的点：[x, y] */
export type StrokePoint = [number, number]

export interface WordItem {
  text: string
  /** naive-icons 里的图标名，没有合适的图就不写 */
  icon?: string | null
}

export interface LessonContent {
  id: string
  char: string
  pinyin: string
  play: {
    /** 引导语，显示在对话框里 */
    line: string
    /** 旁白，读出来的内容可以和显示的不一样 */
    speech: string
  }
  learn: {
    /** 引导语，显示在对话框里 */
    line: string
    /** 旁白，读出来的内容可以和显示的不一样 */
    speech: string
    words: WordItem[]
  }
  practice: {
    line: string
    speech: string
    rounds: number
    perRound: number
    distractors: string[]
  }
  write: {
    line: string
    /** 全部写完后说的话 */
    doneLine?: string
    /** 每一笔的名称，按笔顺排列；数量需与笔画数一致 */
    strokeNames?: string[]
  }
  speak: {
    line: string
    speech: string
    /** 识别成功后的鼓励语 */
    successLine?: string
  }
  result: {
    line: string
    speech: string
  }
  stages: StageType[]
}

export interface LoadedLesson {
  content: LessonContent
  hanzi: HanziStrokeData
}

export interface Curriculum {
  lessons: string[]
}

export const STAGE_TYPES: readonly StageType[] = ['play', 'learn', 'practice', 'write', 'speak', 'result']

/** 汉字 → 数据文件名，按 Unicode 码位命名，避免同音字撞名 */
export function hanziFileName(char: string): string {
  const code = char.codePointAt(0)
  if (code === undefined) throw new Error(`非法字符: "${char}"`)
  return `u${code.toString(16).toUpperCase()}.json`
}
