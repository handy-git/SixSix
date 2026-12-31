import type { LessonContent } from '@/content/types'

export const thousandContent = {
  id: 'thousand',
  char: '千',
  pinyin: 'qiān',
  map: {
    line: '坐上小秋千，认识「千」字吧！',
    lockedLine: '这一关还没开放，先认识「千」字吧！',
    ariaLabel: '坐上小秋千，认识千字',
  },
  // 玩：小狐狸坐上秋千，点一点秋千把它推一推，秋千一下比一下荡得高
  play: {
    line: '推一推小秋千，荡得高高的',
    speech: '小狐狸坐在秋千上啦！点一点秋千，把它推一推，跟着读一遍“千”。',
    goal: 3,
    doneSpeech: '秋千荡得高高的！这就是秋千的“千”。',
  },
  // 认：看一遍「千」的笔顺，再把「秋千荡得高」拆开的字拖回原位
  learn: {
    line: '看一遍「千」怎么写',
    speech: '千，秋千的千。先写一撇，再写一横，最后一竖立在中间。',
    sentence: '秋千荡得高',
    doneSpeech: '秋千荡得高！拼好啦！',
    words: [{ text: '秋千' }],
    shape: {
      groups: [[0], [1, 2]],
      tip: '一撇一横，中间一竖立起来',
      parts: [{ text: '千', name: '一撇、一横、一竖' }],
    },
  },
  // 练：听音找字 → 看小秋千找字 → 看撇横竖找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：秋千的「千」',
        speech: '听一听：秋千的“千”字。请把它找出来。',
        distractors: ['干', '于', '十', '牛'],
      },
      {
        kind: 'picture',
        line: '看图找字：公园里的小秋千',
        speech: '这是公园里的小秋千。请找出“千”字。',
        distractors: ['木', '本', '寸', '林'],
      },
      {
        kind: 'shape',
        line: '看字形找字：一撇一横一竖',
        speech: '看字形：一撇一横，中间一竖立起来。哪个是“千”字？',
        distractors: ['干', '于', '土', '王'],
      },
    ],
  },
  // 写：三笔描红，先撇，再横，最后中间一竖
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住秋千的“千”：先写一撇，再写一横，最后中间一竖。按住红点，跟着笔顺写一写吧。',
    doneLine: '「千」写出来了',
    strokeNames: ['撇', '横', '竖'],
  },
  // 说：千 → 秋千 → 秋千荡得高
  speak: {
    speech: '请说 千。',
    levels: [
      {
        kind: 'char',
        text: '千',
        pinyin: 'qiān',
        line: '请说 千',
        speech: '请说 千。',
        accept: ['干', '牵', '钱'],
      },
      {
        kind: 'word',
        text: '秋千',
        pinyin: 'qiū qiān',
        line: '请说 秋千',
        speech: '请说 秋千。',
      },
      {
        kind: 'sentence',
        text: '秋千荡得高',
        pinyin: 'qiū qiān dàng de gāo',
        line: '请说 秋千荡得高',
        speech: '请说 秋千荡得高。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「千」！会读「秋千」',
    speech: '太棒了！你已经认识秋千的“千”字，还会读秋千啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
