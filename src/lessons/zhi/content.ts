import type { LessonContent } from '@/content/types'

export const zhiContent = {
  id: 'zhi',
  char: '只',
  pinyin: 'zhī',
  map: {
    line: '数一数一只只小鸟，认识「只」字吧！',
    lockedLine: '这一关还没开放，先认识「只」字吧！',
    ariaLabel: '一只小鸟，认识只字',
  },
  // 玩：点一点树枝上睡觉的小鸟，一只只叫醒它们，反复磨耳朵
  play: {
    line: '叫醒树枝上的小鸟',
    speech: '小鸟们在树枝上睡觉啦！点一点，一只只叫醒它们，跟着读一遍一只的“只”。',
    goal: 3,
    doneSpeech: '三只小鸟都醒啦！这就是一只小鸟的“只”。',
  },
  // 认：先看一遍「只」的笔顺，再把「一只小鸟唱歌」拆开的字拖回原位
  learn: {
    line: '看一遍「只」怎么写',
    speech: '只，一只小鸟的只。上面是口，下面是撇和点。',
    sentence: '一只小鸟唱歌',
    doneSpeech: '一只小鸟唱歌！拼好啦！',
    words: [{ text: '一只' }, { text: '三只' }],
    shape: {
      groups: [[0, 1, 2], [3, 4]],
      tip: '口 + 八 = 只',
      parts: [
        { text: '口', name: '口', radical: true },
        { text: '八', name: '撇和点' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：一只小鸟的「只」',
        speech: '听一听：一只小鸟的“只”字。请把它找出来。',
        // 近音干扰：听辨读音之后还要看字形，才找得到口字底的“只”
        distractors: ['支', '枝', '知', '织'],
      },
      {
        kind: 'picture',
        line: '看图找字：一只小鸟',
        speech: '一只小鸟站在枝头唱歌。请找出“只”字。',
        distractors: ['不', '日', '月', '木'],
      },
      {
        kind: 'shape',
        line: '看字形找字：口 + 八',
        speech: '看字形：上面是“口”，下面是“八”。哪个是“只”字？',
        distractors: ['口', '兄', '叭', '四'],
      },
    ],
  },
  // 写：按笔顺描「只」五笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住一只小鸟的“只”：上面是口，下面撇、点。按住红点，跟着笔顺写一写吧。',
    doneLine: '「只」写出来了',
    strokeNames: ['竖', '横折', '横', '撇', '点'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 只。',
    levels: [
      {
        kind: 'char',
        text: '只',
        pinyin: 'zhī',
        line: '请说 只',
        speech: '请说 只。',
        accept: ['支', '枝', '知', '织'],
      },
      {
        kind: 'word',
        text: '一只',
        pinyin: 'yì zhī',
        line: '请说 一只',
        speech: '请说 一只。',
        accept: ['一枝', '一知'],
      },
      {
        kind: 'sentence',
        text: '一只小鸟唱歌。',
        pinyin: 'yì zhī xiǎo niǎo chàng gē',
        line: '请说 一只小鸟唱歌',
        speech: '请说 一只小鸟唱歌。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「只」！会说「一只」',
    speech: '太棒了！你已经认识了一只小鸟的“只”字，还会说一只啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
