import type { LessonContent } from '@/content/types'

export const severalContent = {
  id: 'several',
  char: '几',
  pinyin: 'jǐ',
  map: {
    line: '数一数小果子，认识「几」字吧！',
    lockedLine: '这一关还没开放，先认识「几」字吧！',
    ariaLabel: '数一数小果子，认识几字',
  },
  // 玩：点一点桌上的小果子，逐个数一数，每点一颗跟着读一遍「几」
  play: {
    line: '点一点小果子，数一数',
    speech: '小桌子上摆着几个小果子！点一点小果子，数一数有几个，跟着读一遍“几”。',
    goal: 3,
    doneSpeech: '果子都数过啦！这就是几个的“几”。',
  },
  // 认：先看一遍「几」的笔顺，再把「桌上有几个梨」拆开的字拖回原位
  learn: {
    line: '看一遍「几」怎么写',
    speech: '几，几个的几。先写一撇，再写横折弯钩。',
    sentence: '桌上有几个梨',
    doneSpeech: '桌上有几个梨！拼好啦！',
    words: [{ text: '几个' }, { text: '几只' }],
    shape: {
      groups: [[0], [1]],
      tip: '撇 + 横折弯钩 = 几',
      parts: [
        { text: '丿', name: '撇' },
        { text: '⺄', name: '横折弯钩' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：几个的「几」',
        speech: '听一听：几个的“几”字。请把它找出来。',
        // 近音干扰：听辨读音之后还要看字形，才找得到撇加横折弯钩的“几”
        distractors: ['己', '已', '里', '刀', '人'],
      },
      {
        kind: 'picture',
        line: '看图找字：桌上的小果子',
        speech: '这是桌子上摆着的小果子。请找出几个的“几”字。',
        distractors: ['山', '日', '月', '田', '木'],
      },
      {
        kind: 'shape',
        line: '看字形找字：撇 + 横折弯钩',
        speech: '看字形：左边一撇，右边横折弯钩。哪个是“几”字？',
        distractors: ['人', '八', '刀', '儿', '九'],
      },
    ],
  },
  // 写：按笔顺描「几」两笔：撇、横折弯钩
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住几个的“几”：先写一撇，再写横折弯钩。按住红点，跟着笔顺写一写吧。',
    doneLine: '「几」写出来了',
    strokeNames: ['撇', '横折弯钩'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 几。',
    levels: [
      {
        kind: 'char',
        text: '几',
        pinyin: 'jǐ',
        line: '请说 几',
        speech: '请说 几。',
        accept: ['己', '已', '挤'],
      },
      {
        kind: 'word',
        text: '几个',
        pinyin: 'jǐ gè',
        line: '请说 几个',
        speech: '请说 几个。',
        accept: ['己个'],
      },
      {
        kind: 'sentence',
        text: '桌上有几个梨。',
        pinyin: 'zhuō shàng yǒu jǐ gè lí',
        line: '请说 桌上有几个梨',
        speech: '请说 桌上有几个梨。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「几」！会读「几个」',
    speech: '太棒了！你已经认识了几个的“几”字，还会读几个啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
