import type { LessonContent } from '@/content/types'

export const headContent = {
  id: 'head',
  char: '头',
  pinyin: 'tóu',
  map: {
    line: '和小动物点点头，认识「头」字吧！',
    lockedLine: '这一关还没开放，先认识「头」字吧！',
    ariaLabel: '小动物点头，认识头字',
  },
  // 玩：小动物点点头——点一下小动物，它就低头点一点，反复磨耳朵
  play: {
    line: '点一点小动物',
    speech: '小动物点点头啦！点一点小动物，它就会点点头，跟着读一遍「头」。',
    goal: 3,
    doneSpeech: '小动物都点头啦！这就是点头的头。',
  },
  // 认：先看一遍「头」的笔顺，再把「小狐狸点点头」拆开的字拖回原位
  learn: {
    line: '看一遍「头」怎么写',
    speech: '头，点头的头。上面是两点，下面是大。',
    sentence: '小狐狸点点头',
    doneSpeech: '小狐狸点点头！拼好啦！',
    words: [{ text: '头发' }, { text: '点头' }],
    shape: {
      groups: [[0, 1], [2, 3, 4]],
      tip: '两点 + 大 = 头',
      parts: [
        { text: '丷', name: '两点' },
        { text: '大', name: '大', radical: true },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：点头的「头」',
        speech: '听一听：点头的“头”字。请把它找出来。',
        distractors: ['豆', '斗', '又', '大'],
      },
      {
        kind: 'picture',
        line: '看图找字：小动物的头',
        speech: '这是小动物的头。请找出“头”字。',
        distractors: ['手', '口', '日', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：两点加大',
        speech: '看字形：两点加个大。哪个是“头”字？',
        distractors: ['大', '斗', '石', '又'],
      },
    ],
  },
  // 写：按笔顺描「头」五笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住点头的“头”：先写两点，再写横、撇，最后写一点。按住红点，跟着笔顺写一写吧。',
    doneLine: '「头」写出来了',
    strokeNames: ['点', '点', '横', '撇', '点'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 头。',
    levels: [
      {
        kind: 'char',
        text: '头',
        pinyin: 'tóu',
        line: '请说 头',
        speech: '请说 头。',
        accept: ['投', '豆', '斗'],
      },
      {
        kind: 'word',
        text: '头发',
        pinyin: 'tóu fa',
        line: '请说 头发',
        speech: '请说 头发。',
        accept: ['投发'],
      },
      {
        kind: 'sentence',
        text: '小狐狸点点头。',
        pinyin: 'xiǎo hú li diǎn diǎn tóu',
        line: '请说 小狐狸点点头',
        speech: '请说 小狐狸点点头。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「头」！会说「点头」',
    speech: '太棒了！你已经认识了点头的“头”字，还会说头发啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
