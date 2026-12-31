import type { LessonContent } from '@/content/types'

export const openContent = {
  id: 'open',
  char: '开',
  pinyin: 'kāi',
  map: {
    line: '点开小花，认识「开」字吧！',
    lockedLine: '这一关还没开放，先认识「开」字吧！',
    ariaLabel: '花朵开放，认识开字',
  },
  // 玩：花园里的花苞都合上了，点一点花苞，让它们一朵朵开出来
  play: {
    line: '点开小花苞',
    speech: '花园里的小花苞都合上啦。点一点花苞，让它们一朵朵开出来吧！',
    goal: 3,
    doneSpeech: '花都开啦！这就是开花的开。',
  },
  // 认：先看一遍「开」的笔顺，再把「花儿开了」拆开的字拖回原位
  learn: {
    line: '看一遍「开」怎么写',
    speech: '开，开花的开。先写两横，左边一撇，右边一竖。',
    sentence: '花儿开了',
    doneSpeech: '花儿开了！拼好啦！',
    words: [{ text: '开花' }, { text: '开门' }],
    shape: {
      groups: [[0, 1], [2, 3]],
      tip: '两横 + 廾 = 开',
      parts: [
        { text: '一', name: '两横' },
        { text: '廾', name: '撇和竖', radical: true },
      ],
    },
  },
  // 练：开主题三题——听音、看盛开的小花、看字形（两横 + 一撇一竖）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：开花的「开」',
        speech: '听一听：开花的“开”字。请把它找出来。',
        distractors: ['凯', '楷', '铠', '并'],
      },
      {
        kind: 'picture',
        line: '看图找字：盛开的小花',
        speech: '小花开放了，真好看。请找出开花的“开”字。',
        distractors: ['山', '石', '日', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：两横加一撇一竖',
        speech: '看字形：上面两横，左边一撇，右边一竖。哪个是开花的“开”字？',
        distractors: ['井', '并', '干', '天'],
      },
    ],
  },
  // 写：按笔顺描「开」四笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住开花的“开”：先写两横，左边一撇，右边一竖。按住红点，跟着笔顺写一写吧。',
    doneLine: '「开」写出来了',
    strokeNames: ['横', '横', '撇', '竖'],
  },
  // 说：开 → 开花 → 花儿开了
  speak: {
    speech: '请说 开。',
    levels: [
      {
        kind: 'char',
        text: '开',
        pinyin: 'kāi',
        line: '请说 开',
        speech: '请说 开。',
        accept: ['凯', '楷', '铠'],
      },
      {
        kind: 'word',
        text: '开花',
        pinyin: 'kāi huā',
        line: '请说 开花',
        speech: '请说 开花。',
        accept: ['凯花'],
      },
      {
        kind: 'sentence',
        text: '花儿开了。',
        pinyin: 'huā er kāi le',
        line: '请说 花儿开了',
        speech: '请说 花儿开了。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「开」！会读「开花」',
    speech: '太棒了！你已经认识了开花的“开”字，还会读开花啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
