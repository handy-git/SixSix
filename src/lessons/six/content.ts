import type { LessonContent } from '@/content/types'

export const sixContent = {
  id: 'six',
  char: '六',
  pinyin: 'liù',
  map: {
    line: '数一数六，认识「六」字吧！',
    lockedLine: '这一关还没开放，先认识「六」字吧！',
    ariaLabel: '数一数六，认识六字',
  },
  // 玩：夜晚草丛里藏着三只小萤火虫，点一点把它们都点亮，围着小灯笼闪呀闪
  play: {
    line: '点亮小萤火虫',
    speech: '夜晚的草丛里藏着三只小萤火虫。点一点它们，把它们都点亮吧！',
    goal: 3,
    doneSpeech: '萤火虫都亮啦！这就是数字六的“六”。',
  },
  // 认：先看一遍「六」的笔顺，再把「六只小蜜蜂」拆开的字拖回原位
  learn: {
    line: '看一遍「六」怎么写',
    speech: '六，六个的六。先写上面一点，再写一横，然后左边一撇，最后右边一点，就像小房子的屋顶和两条小短腿。',
    sentence: '六只小蜜蜂',
    doneSpeech: '六只小蜜蜂！拼好啦！',
    words: [{ text: '六个' }, { text: '六月' }],
    shape: {
      groups: [[0, 1], [2, 3]],
      tip: '一点一横，撇点分开像小房子',
      parts: [{ text: '六', name: '一点一横，两条小短腿' }],
    },
  },
  // 练：听音找字 → 看小蜜蜂找字 → 看一点一横两条腿的字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：六个的「六」',
        speech: '听一听：六个的“六”字。请把它找出来。',
        distractors: ['八', '九', '十', '儿', '入'],
      },
      {
        kind: 'picture',
        line: '看图找字：六只小蜜蜂',
        speech: '这是六只小蜜蜂。请找出“六”字。',
        distractors: ['小', '大', '人', '八', '九'],
      },
      {
        kind: 'shape',
        line: '看字形找字：一点一横两条腿',
        speech: '看字形：上面一点一横，撇和点分开站。哪个是“六”字？',
        distractors: ['八', '人', '入', '大', '文'],
      },
    ],
  },
  // 写：四笔描红，先点，再横，然后撇，最后点
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住数字的“六”：先写上面一点，再写一横，然后左边一撇，最后右边一点。按住红点，跟着笔顺写一写吧。',
    doneLine: '「六」写出来了',
    strokeNames: ['点', '横', '撇', '点'],
  },
  // 说：六 → 六个 → 六只小蜜蜂
  speak: {
    speech: '请说 六。',
    levels: [
      {
        kind: 'char',
        text: '六',
        pinyin: 'liù',
        line: '请说 六',
        speech: '请说 六。',
        accept: ['留', '溜'],
      },
      {
        kind: 'word',
        text: '六个',
        pinyin: 'liù gè',
        line: '请说 六个',
        speech: '请说 六个。',
      },
      {
        kind: 'sentence',
        text: '六只小蜜蜂',
        pinyin: 'liù zhī xiǎo mì fēng',
        line: '请说 六只小蜜蜂',
        speech: '请说 六只小蜜蜂。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「六」！会读「六个」',
    speech: '太棒了！你已经认识数字的“六”字，还会读六个啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
