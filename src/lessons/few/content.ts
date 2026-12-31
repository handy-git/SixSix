import type { LessonContent } from '@/content/types'

export const fewContent = {
  id: 'few',
  char: '少',
  pinyin: 'shǎo',
  map: {
    line: '认识小红浆果，认识「少」字吧！',
    lockedLine: '这一关还没开放，先认识「少」字吧！',
    ariaLabel: '浆果变少找「少」字',
  },
  // 玩：小碗里装着几颗小红浆果，点一下拿走一颗，果子越来越少
  play: {
    line: '点一点，拿走小浆果',
    speech: '小碗里装着几颗小红浆果。点一下拿走一颗，果子就变少啦！',
    goal: 3,
    doneSpeech: '果子越来越少啦！这就是多少的“少”。',
  },
  // 认：先看一遍「少」的笔顺，再把「果子少了一颗」拆开的字拖回原位
  learn: {
    line: '看一遍「少」怎么写',
    speech: '少，多少的少。先写中间一竖，再写左边一撇，接着右边一点，最后长撇撇下来。',
    sentence: '果子少了一颗',
    doneSpeech: '果子少了一颗！拼好啦！',
    words: [{ text: '多少' }, { text: '很少' }],
    shape: {
      groups: [[0, 1, 2], [3]],
      tip: '竖 + 撇 + 点 + 长撇 = 少',
      parts: [
        { text: '丨', name: '中间一竖' },
        { text: '丿', name: '左边一撇' },
        { text: '丶', name: '右边一点' },
        { text: '丿', name: '长撇落下' },
      ],
    },
  },
  // 练：浆果主题三题——听声音、看浆果、看字形（竖 + 撇 + 点 + 长撇）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：多少的「少」',
        speech: '听，小碗里的果子变少啦。请找出「少」字。',
        distractors: ['小', '心', '三', '大'],
      },
      {
        kind: 'picture',
        line: '看图找字：盘里少了浆果',
        speech: '盘子里只剩下两颗小浆果。请找出「少」字。',
        distractors: ['大', '日', '月', '火'],
      },
      {
        kind: 'shape',
        line: '看字形找字：一竖加撇点长撇',
        speech: '看字形：中间一竖，左边一撇，右边一点，长撇落下。哪个是「少」字？',
        distractors: ['小', '尖', '心', '大'],
      },
    ],
  },
  // 写：按笔顺描「少」四笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住多少的“少”：先写中间一竖，再写左边一撇，接着右边一点，最后长撇撇下来。按住红点，跟着笔顺写一写吧。',
    doneLine: '「少」写出来了',
    strokeNames: ['竖', '撇', '点', '撇'],
  },
  // 说：少 → 多少 → 果子很少
  speak: {
    speech: '请说 少。',
    levels: [
      {
        kind: 'char',
        text: '少',
        pinyin: 'shǎo',
        line: '请说 少',
        speech: '请说 少。',
        accept: ['吵', '炒', '小'],
      },
      {
        kind: 'word',
        text: '多少',
        pinyin: 'duō shǎo',
        line: '请说 多少',
        speech: '请说 多少。',
        accept: ['多小'],
      },
      {
        kind: 'sentence',
        text: '果子很少。',
        pinyin: 'guǒ zi hěn shǎo',
        line: '请说 果子很少',
        speech: '请说 果子很少。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「少」！会读「多少」',
    speech: '太棒了！你已经认识多少的“少”字，还会读多少啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
