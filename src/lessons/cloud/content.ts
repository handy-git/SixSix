import type { LessonContent } from '@/content/types'

export const cloudContent = {
  id: 'cloud',
  char: '云',
  pinyin: 'yún',
  map: {
    line: '白白的云朵飘上天，认识「云」字吧！',
    lockedLine: '这一关还没开放，先认识「云」字吧！',
    ariaLabel: '看白云飘上天，认识云字',
  },
  // 玩：送白云飘上天——点一点草地上的小白云，看它们悠悠飘上蓝天
  play: {
    line: '送白云飘上天',
    speech: '蓝蓝的天上白云飘！点一点草地上的小白云，送它们飘上天空，这就是白云的「云」。',
    goal: 3,
    doneSpeech: '三朵白云都飘上天啦！这就是白云的云。',
  },
  // 认：先看一遍「云」的笔顺，再把「天上白云飘」拆开的字拖回原位
  learn: {
    line: '看一遍「云」怎么写',
    speech: '云，白云的云。上面两横，下面撇折加点，像一朵软软的云。',
    sentence: '天上白云飘',
    doneSpeech: '天上白云飘！拼好啦！',
    words: [{ text: '白云' }, { text: '云朵' }],
    shape: {
      groups: [[0, 1], [2, 3]],
      tip: '二 + 厶 = 云',
      parts: [
        { text: '二', name: '两横' },
        { text: '厶', name: '撇折加点' },
      ],
    },
  },
  // 练：听云字找字 → 看天上白云找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：白云的「云」',
        speech: '听一听：白云的“云”字。请把它找出来。',
        // 近音、近形干扰：听辨读音后还要看字形，才找得到两横加撇折点的“云”
        distractors: ['去', '么', '公', '会'],
      },
      {
        kind: 'picture',
        line: '看图找字：天上的白云',
        speech: '蓝蓝的天上飘着白云。请找出“云”字。',
        // 不用“白”等白云词语里的字做干扰项，避免图片语义把孩子带到错误答案
        distractors: ['日', '月', '山', '风'],
      },
      {
        kind: 'shape',
        line: '看字形找字：二 + 厶',
        speech: '看字形：上面两横，下面撇折加点。哪个是“云”字？',
        distractors: ['去', '会', '公', '么'],
      },
    ],
  },
  // 写：按笔顺描红，感受上「二」下「厶」的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住白云的“云”：先写两横，再写撇折，最后写一点。按住红点，跟着笔顺写一写吧。',
    doneLine: '「云」写出来了',
    strokeNames: ['横', '横', '撇折', '点'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 云。',
    levels: [
      {
        kind: 'char',
        text: '云',
        pinyin: 'yún',
        line: '请说 云',
        speech: '请说 云。',
        accept: ['匀', '允'],
      },
      {
        kind: 'word',
        text: '白云',
        pinyin: 'bái yún',
        line: '请说 白云',
        speech: '请说 白云。',
        accept: ['白匀'],
      },
      {
        kind: 'sentence',
        text: '天上白云飘。',
        pinyin: 'tiān shàng bái yún piāo',
        line: '请说 天上白云飘',
        speech: '请说 天上白云飘。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「云」！会读「白云」',
    speech: '太棒了！你已经认识了白云的“云”字，还会读白云啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
