import type { LessonContent } from '@/content/types'

export const girlContent = {
  id: 'girl',
  char: '女',
  pinyin: 'nǚ',
  map: {
    line: '认识可爱的小女孩，认识「女」字吧！',
    lockedLine: '这一关还没开放，先认识「女」字吧！',
    ariaLabel: '可爱的小女孩，认识女字',
  },
  // 玩：给小女孩戴上三朵小花，每戴一朵跟着读一遍「女」
  play: {
    line: '给小女孩戴上小花',
    speech: '漂亮的小女孩来啦！把小花一朵一朵戴到她的发上，跟着读一遍「女」。',
    goal: 3,
    doneSpeech: '三朵花都戴好啦！这个可爱的小女孩，就是女儿的女。',
  },
  // 认：先看一遍「女」的笔顺，再把「小女孩笑哈哈」拆开的字拖回原位
  learn: {
    line: '看一遍「女」怎么写',
    speech: '女，女孩的女。先写撇点，再写一撇，最后一横托住。',
    sentence: '小女孩笑哈哈',
    doneSpeech: '小女孩笑哈哈！拼好啦！',
    words: [{ text: '女孩' }, { text: '女儿' }],
    shape: {
      groups: [[0, 1], [2]],
      tip: '撇点、撇、横，像一个站着的小女孩',
      parts: [{ text: '女', name: '站着的小女孩', radical: true }],
    },
  },
  // 练：女主题三题——听读音、看小女孩、看字形（撇点加撇加横）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：女孩的「女」',
        speech: '听一听：女孩的“女”字。请把它找出来。',
        // 近音干扰：听辨读音之后还要看字形，才找得到「女」
        distractors: ['你', '奶', '那', '牛'],
      },
      {
        kind: 'picture',
        line: '看图找字：可爱的小女孩',
        speech: '这是一个可爱的小女孩。请找出女孩的“女”字。',
        // 不用家人、姐妹等词语里的字做干扰项，避免图片语义把孩子带到错误答案
        distractors: ['山', '日', '月', '木'],
      },
      {
        kind: 'shape',
        line: '看字形找字：撇点、撇、横',
        speech: '看字形：撇点、一撇、一横。哪个是女孩的“女”字？',
        distractors: ['母', '安', '子', '大'],
      },
    ],
  },
  // 写：按笔顺描「女」三笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住女孩的“女”：先写撇点，再写一撇，最后一横托住。按住红点，跟着笔顺写一写吧。',
    doneLine: '「女」写出来了',
    strokeNames: ['撇点', '撇', '横'],
  },
  // 说：女 → 女孩 → 小女孩笑哈哈
  speak: {
    speech: '请说 女。',
    levels: [
      {
        kind: 'char',
        text: '女',
        pinyin: 'nǚ',
        line: '请说 女',
        speech: '请说 女。',
        accept: ['你', '努', '陆'],
      },
      {
        kind: 'word',
        text: '女孩',
        pinyin: 'nǚ hái',
        line: '请说 女孩',
        speech: '请说 女孩。',
        accept: ['你孩'],
      },
      {
        kind: 'sentence',
        text: '小女孩笑哈哈。',
        pinyin: 'xiǎo nǚ hái xiào hā hā',
        line: '请说 小女孩笑哈哈',
        speech: '请说 小女孩笑哈哈。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「女」！会读「女孩」',
    speech: '太棒了！你已经认识了女孩的“女”字，还会读女孩啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
