import type { LessonContent } from '@/content/types'

export const flowerContent = {
  id: 'flower',
  char: '花',
  pinyin: 'huā',
  map: {
    line: '采一采花园里的小花，认识「花」字吧！',
    lockedLine: '这一关还没开放，先认识「花」字吧！',
    ariaLabel: '花园采花，认识花字',
  },
  // 玩：花园里开着三朵小花，点一点采下来送给小狐狸，每送一朵听一遍「花」
  play: {
    line: '采朵小花送给小狐狸',
    speech: '花园里开着三朵小花。点一点花朵，把它采下来送给小狐狸，跟着读一遍“花”。',
    goal: 3,
    doneSpeech: '三朵小花都送到啦！这就是花朵的“花”。',
  },
  // 认：先看一遍「花」的笔顺，再把「花园里有小花」拆开的字拖回原位
  learn: {
    line: '看一遍「花」怎么写',
    speech: '花，花朵的花。上面是草字头，下面是化。',
    sentence: '花园里有小花',
    doneSpeech: '花园里有小花！拼好啦！',
    words: [{ text: '花朵' }, { text: '花园' }],
    shape: {
      groups: [[0, 1, 2], [3, 4, 5, 6]],
      tip: '艹 + 化 = 花',
      parts: [
        { text: '艹', name: '草字头', radical: true },
        { text: '化', name: '化' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：花朵的「花」',
        speech: '听一听：花朵的“花”字。请把它找出来。',
        // 近音干扰：华、画、化读音相近，还要看字形才找得到草字头加“化”
        distractors: ['华', '画', '化', '草'],
      },
      {
        kind: 'picture',
        line: '看图找字：花园里的花',
        speech: '花园里开着漂亮的小花。请找出花朵的“花”字。',
        distractors: ['山', '石', '日', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：草字头 + 化',
        speech: '看字形：上面是草字头，下面是“化”。哪个是花朵的“花”字？',
        distractors: ['化', '草', '芬', '华'],
      },
    ],
  },
  // 写：按笔顺描「花」七笔，感受上「艹」下「化」的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住花朵的“花”：上面是草字头，下面是化。按住红点，跟着笔顺写一写吧。',
    doneLine: '「花」写出来了',
    strokeNames: ['横', '竖', '竖', '撇', '竖', '撇', '竖弯钩'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 花。',
    levels: [
      {
        kind: 'char',
        text: '花',
        pinyin: 'huā',
        line: '请说 花',
        speech: '请说 花。',
        accept: ['华', '画', '化'],
      },
      {
        kind: 'word',
        text: '花朵',
        pinyin: 'huā duǒ',
        line: '请说 花朵',
        speech: '请说 花朵。',
        accept: ['华朵'],
      },
      {
        kind: 'sentence',
        text: '花园里有小花。',
        pinyin: 'huā yuán lǐ yǒu xiǎo huā',
        line: '请说 花园里有小花',
        speech: '请说 花园里有小花。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「花」！会读「花朵」',
    speech: '太棒了！你已经认识了花朵的“花”字，还会读花朵啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
