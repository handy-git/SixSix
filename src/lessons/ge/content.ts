import type { LessonContent } from '@/content/types'

export const geContent = {
  id: 'ge',
  char: '个',
  pinyin: 'gè',
  map: {
    line: '数一数果子，认识「个」字吧！',
    lockedLine: '这一关还没开放，先认识「个」字吧！',
    ariaLabel: '数果子，认识个字',
  },
  // 玩：数果子，按顺序点一个数一个，果子上跳出数字牌
  play: {
    line: '数一数果子有几个',
    speech: '草地上有几个果子。点一个，数一个，跟着读一遍“个”。',
    goal: 3,
    doneSpeech: '三个果子都数到啦！一个、两个、三个，这就是“个”。',
  },
  // 认：先看一遍「个」的笔顺，再把「一个红苹果」拆开的字拖回原位
  learn: {
    line: '看一遍「个」怎么写',
    speech: '个，一个两个的个。上面是人字头，下面一竖。',
    sentence: '一个红苹果',
    doneSpeech: '一个红苹果！拼好啦！',
    words: [{ text: '一个' }, { text: '两个' }],
    shape: {
      groups: [[0, 1], [2]],
      tip: '人字头 + 一竖 = 个',
      parts: [
        { text: '人', name: '人字头', radical: true },
        { text: '丨', name: '竖' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：一个的「个」',
        speech: '听一听：一个两个的“个”字。请把它找出来。',
        // 近形字干扰：人、大、入、丁，都和“个”形近但读音不同
        distractors: ['人', '大', '入', '丁'],
      },
      {
        kind: 'picture',
        line: '看图找字：数果子',
        speech: '这里有一个果子。请找出“个”字。',
        // 不用“果”等果子词语里的字做干扰项，避免图片语义把孩子带到错误答案
        distractors: ['日', '月', '山', '石'],
      },
      {
        kind: 'shape',
        line: '看字形找字：人字头加一竖',
        speech: '看字形：上面是人字头“人”，下面一竖。哪个是“个”字？',
        distractors: ['人', '大', '入', '十'],
      },
    ],
  },
  // 写：按笔顺描红，感受上「人」下「丨」的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住一个两个的“个”：先写撇，再写捺，最后写一竖。按住红点，跟着笔顺写一写吧。',
    doneLine: '「个」写出来了',
    strokeNames: ['撇', '捺', '竖'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 个。',
    levels: [
      {
        kind: 'char',
        text: '个',
        pinyin: 'gè',
        line: '请说 个',
        speech: '请说 个。',
        accept: ['各', '哥', '歌'],
      },
      {
        kind: 'word',
        text: '一个',
        pinyin: 'yí gè',
        line: '请说 一个',
        speech: '请说 一个。',
        accept: ['一格', '一各'],
      },
      {
        kind: 'sentence',
        text: '一个红苹果。',
        pinyin: 'yí gè hóng píng guǒ',
        line: '请说 一个红苹果',
        speech: '请说 一个红苹果。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「个」！会读「一个」',
    speech: '太棒了！你已经认识了一个两个的“个”字，还会读“一个”啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
