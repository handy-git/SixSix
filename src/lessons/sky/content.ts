import type { LessonContent } from '@/content/types'

export const skyContent = {
  id: 'sky',
  char: '天',
  pinyin: 'tiān',
  map: {
    line: '放风筝看蓝天，认识“天”字吧！',
    lockedLine: '这一关还没开放，先认识「天」字吧！',
    ariaLabel: '放风筝看蓝天，认识天字',
  },
  // 玩：放飞风筝，每放飞一只听一遍「天」，反复磨耳朵
  play: {
    line: '放风筝，认识「天」',
    speech: '放风筝啦！每放飞一只风筝，就跟着读一遍天空的「天」。',
    goal: 3,
    doneSpeech: '三只风筝都飞上蓝天啦！它们都是天空的天。',
  },
  // 认：先看一遍「天」的笔顺，再把「蓝蓝的天空」拆开的字拖回原位
  learn: {
    line: '看一遍「天」怎么写',
    speech: '天，天空的天。上面是两横，下面是人字。',
    sentence: '蓝蓝的天空',
    doneSpeech: '蓝蓝的天空！拼好啦！',
    words: [{ text: '天空' }, { text: '蓝天' }],
    shape: {
      groups: [[0, 1], [2, 3]],
      tip: '二 + 人 = 天',
      parts: [
        { text: '二', name: '两横' },
        { text: '人', name: '人字' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：天空的「天」',
        speech: '听一听：天空的“天”字。请把它找出来。',
        // 近音字干扰：听辨读音之后还要看字形，才找得到两横加人字的“天”
        distractors: ['田', '夫', '大', '无'],
      },
      {
        kind: 'picture',
        line: '看图找字：天空的「天」',
        speech: '这是蓝蓝的天空。请找出天空的“天”字。',
        // 不用“空”等天空词语里的字做干扰项，避免图片语义把孩子带到错误答案
        distractors: ['日', '月', '云', '山'],
      },
      {
        kind: 'shape',
        line: '看字形找字：二 + 人',
        speech: '看字形：上面是两横，下面是“人”。哪个是天空的“天”字？',
        distractors: ['夫', '大', '人', '无'],
      },
    ],
  },
  // 写：按笔顺描红，感受上「二」下「人」的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住天空的“天”：上面是两横，下面是人。按住红点，跟着笔顺写一写吧。',
    doneLine: '「天」写出来了',
    strokeNames: ['横', '横', '撇', '捺'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 天。',
    levels: [
      {
        kind: 'char',
        text: '天',
        pinyin: 'tiān',
        line: '请说 天',
        speech: '请说 天。',
        accept: ['田', '添', '甜'],
      },
      {
        kind: 'word',
        text: '天空',
        pinyin: 'tiān kōng',
        line: '请说 天空',
        speech: '请说 天空。',
        accept: ['田空'],
      },
      {
        kind: 'sentence',
        text: '天上飘着白云。',
        pinyin: 'tiān shàng piāo zhe bái yún',
        line: '请说 天上飘着白云',
        speech: '请说 天上飘着白云。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「天」！会读「天空」',
    speech: '太棒了！你已经认识了天空的“天”字，还会读天空啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
