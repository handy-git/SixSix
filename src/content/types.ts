/** 核心学习五步：玩 → 认 → 练 → 写 → 说；顺序固定，不允许增删或调换 */
export const LESSON_STEPS = ['play', 'learn', 'practice', 'write', 'speak'] as const
export type LessonStep = (typeof LESSON_STEPS)[number]

/** 一节课里的环节类型；结算固定排在五步之后 */
export const STAGE_TYPES = [...LESSON_STEPS, 'result'] as const
export type StageType = (typeof STAGE_TYPES)[number]

/** 练的题型：听音找字 / 看图找字 / 看字形找字 */
export type PracticeTaskKind = 'listen' | 'picture' | 'shape'

export interface PracticeTask {
  kind: PracticeTaskKind
  /** 顶部木牌上的提示 */
  line: string
  /** 进入这一题时朗读的引导语 */
  speech: string
  /** 这一题的干扰字，不含目标字本身 */
  distractors: string[]
}

/** 说的三级：单字 → 词语 → 短句 */
export type SpeakLevelKind = 'char' | 'word' | 'sentence'

export interface SpeakLevel {
  kind: SpeakLevelKind
  /** 要读的内容：单字 / 词语 / 短句 */
  text: string
  pinyin?: string
  /** 狐狸气泡里的提示 */
  line: string
  /** 进入这一级时朗读的引导语 */
  speech: string
  /** 语音识别额外认可的近音说法 */
  accept?: string[]
}

/** 字形拆解的一个部件，例如「艹 · 草字头」 */
export interface ShapePart {
  text: string
  name: string
  /** 偏旁部首，笔顺演示时用部首色突出 */
  radical?: boolean
}

export interface LearnShape {
  /** 字形口诀：由若干字形部件拼成目标字 */
  tip: string
  parts: ShapePart[]
  /**
   * 看字形找字用的笔画分组：每组是若干笔画下标（0 起），最多 3 组、互不重复且覆盖全部笔画。
   * 只渲染笔画形状，不显示文字说明。
   */
  groups: number[][]
}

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
}

export interface LessonContent {
  id: string
  char: string
  pinyin: string
  map: {
    line: string
    lockedLine: string
    ariaLabel: string
  }
  /** 玩：趣味互动引入汉字；引擎只记「完成 goal 次有效操作」，具体怎么玩由字包场景自己设计 */
  play: {
    /** 引导语，显示在对话框里 */
    line: string
    /** 旁白，读出来的内容可以和显示的不一样 */
    speech: string
    /** 需要完成的有效操作次数（点、拖、按都算），1–6，不写默认 3 */
    goal?: number
    /** 全部完成后的收尾播报 */
    doneSpeech?: string
  }
  /** 认：先看一遍笔顺，再把一句话拆开的字拖回原位 */
  learn: {
    /** 引导语，显示在对话框里 */
    line: string
    /** 旁白：写字时的讲解 */
    speech: string
    /** 要拼回的一句短话：固定 4–6 个汉字，且必须包含目标字 */
    sentence: string
    /** 整句拼好后的播报 */
    doneSpeech?: string
    words: WordItem[]
    /** 字形拆解；有部首数据时笔顺演示会给部首着色 */
    shape?: LearnShape
    /** 字义短句，例如「红红的、甜甜的水果」 */
    meaning?: string
  }
  /** 练：通过辨认字形、听音找字等任务进行巩固 */
  practice: {
    /** 每题几个字牌 */
    perRound: number
    /** 按顺序进行的题目，每一题可以是不同题型 */
    tasks: PracticeTask[]
  }
  /** 写：体验运笔与笔画顺序，感受汉字结构 */
  write: {
    /** 引导语，显示在对话框里 */
    line: string
    /** 旁白；不写则朗读 line */
    speech?: string
    /** 全部写完后说的话 */
    doneLine?: string
    /** 每一笔的名称，按笔顺排列；数量需与笔画数一致 */
    strokeNames?: string[]
  }
  /** 说：从单字延伸到词语和短句，练习口语表达 */
  speak: {
    /** 进入「说」时的引导播报 */
    speech: string
    /** 按顺序读：单字 → 词语 → 短句 */
    levels: SpeakLevel[]
    /** 全部读完后的鼓励语 */
    successLine?: string
  }
  result: {
    line: string
    speech: string
  }
  /** 必须严格是 玩→认→练→写→说→结算 */
  stages: StageType[]
}

export interface LoadedLesson {
  content: LessonContent
  hanzi: HanziStrokeData
}