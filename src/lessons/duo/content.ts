import type { LessonContent } from '@/content/types'

export const duoContent = {
  id: 'duo',
  char: '朵',
  pinyin: 'duǒ',
  map: {
    line: '摘一朵小花，认识「朵」字吧！',
    lockedLine: '这一关还没开放，先认识「朵」字吧！',
    ariaLabel: '摘一朵小花，认识朵字',
  },
  // 玩：摘一朵小花送给狐狸老师，每送一朵听一遍「朵」，反复磨耳朵
  play: {
    line: '摘一朵小花，送给狐狸',
    speech: '草地上开了三朵小花！点一朵摘下来，送给狐狸老师吧，每送一朵就跟着读一遍花朵的「朵」。',
    goal: 3,
    doneSpeech: '三朵小花都送出去啦！它们都是花朵的朵。',
  },
  // 认：先看一遍「朵」的笔顺，再把「一朵大红花」拆开的字拖回原位
  learn: {
    line: '看一遍「朵」怎么写',
    speech: '朵，花朵的朵。上面是几字，下面是木字，像用小木头托着一朵花。',
    sentence: '一朵大红花',
    doneSpeech: '一朵大红花！拼好啦！',
    words: [{ text: '花朵' }, { text: '云朵' }],
    shape: {
      groups: [[0, 1], [2, 3, 4, 5]],
      tip: '几 + 木 = 朵',
      parts: [
        { text: '几', name: '几' },
        { text: '木', name: '木' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：花朵的「朵」',
        speech: '听一听：花朵的“朵”字。请把它找出来。',
        // 近音字干扰：听辨读音之后还要看字形，才找得到几下面带木的“朵”
        distractors: ['躲', '多', '机', '木'],
      },
      {
        kind: 'picture',
        line: '看图找字：一朵大红花',
        speech: '这是一朵大红花。请找出花朵的“朵”字。',
        // 不用“花”等花朵词语里的字做干扰项，避免图片语义把孩子带到错误答案
        distractors: ['山', '石', '水'],
      },
      {
        kind: 'shape',
        line: '看字形找字：几 + 木',
        speech: '看字形：上面是“几”，下面是“木”。哪个是花朵的“朵”字？',
        distractors: ['机', '杂', '林'],
      },
    ],
  },
  // 写：按笔顺描红，感受上「几」下「木」的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住花朵的“朵”：先写上面的撇和横折弯，再写下面木字的横、竖、撇、捺。按住红点，跟着笔顺写一写吧。',
    doneLine: '「朵」写出来了',
    strokeNames: ['撇', '横折弯', '横', '竖', '撇', '捺'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 朵。',
    levels: [
      {
        kind: 'char',
        text: '朵',
        pinyin: 'duǒ',
        line: '请说 朵',
        speech: '请说 朵。',
        accept: ['多', '躲', '剁'],
      },
      {
        kind: 'word',
        text: '花朵',
        pinyin: 'huā duǒ',
        line: '请说 花朵',
        speech: '请说 花朵。',
        accept: ['花躲'],
      },
      {
        kind: 'sentence',
        text: '天上一朵白云',
        pinyin: 'tiān shàng yī duǒ bái yún',
        line: '请说 天上一朵白云',
        speech: '请说 天上一朵白云。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「朵」！会读「花朵」',
    speech: '太棒了！你已经认识了花朵的“朵”字，还会读花朵啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
