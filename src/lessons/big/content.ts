import type { LessonContent } from '@/content/types'

export const bigContent = {
  id: 'big',
  char: '大',
  pinyin: 'dà',
  map: {
    line: '大象长大了，认识「大」字吧！',
    lockedLine: '这一关还没开放，先认识「大」字吧！',
    ariaLabel: '大象长大，认识大字',
  },
  // 玩：大象吹气球——连点气球帮大象吹气，气球一下比一下大
  play: {
    line: '点一点，吹大气球',
    speech: '大象有一只小气球。点一点气球，帮它吹得越来越大吧！',
    goal: 3,
    doneSpeech: '气球吹得大大的！这就是大小的“大”。',
  },
  // 认：先看一遍「大」的笔顺，再把「大象鼻子长」拆开的字拖回原位
  learn: {
    line: '看一遍「大」怎么写',
    speech: '大，大象的大。先写中间一横，再写左边撇，最后右边捺。',
    sentence: '大象鼻子长',
    doneSpeech: '大象鼻子长！拼好啦！',
    words: [{ text: '大象' }, { text: '大门' }],
    shape: {
      groups: [[0], [1, 2]],
      tip: '一横在中间，撇捺张开像大象的大耳朵',
      parts: [{ text: '大', name: '张开的撇捺' }],
    },
  },
  // 练：大字主题三题——听音找字、看大象找字、看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：大象的「大」',
        speech: '听一听：大象的“大”字。请把它找出来。',
        distractors: ['太', '天', '木', '目'],
      },
      {
        kind: 'picture',
        line: '看图找字：大大的大象',
        speech: '这是一只大大的大象。请找出“大”字。',
        distractors: ['山', '水', '日', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：一横加撇捺',
        speech: '看字形：中间一横，撇和捺向两边张开。哪个是“大”字？',
        distractors: ['太', '天', '木', '人'],
      },
    ],
  },
  // 写：按笔顺描「大」三笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住大象的“大”：先写中间一横，再写左边撇，最后写右边捺。按住红点，跟着笔顺写一写吧。',
    doneLine: '「大」写出来了',
    strokeNames: ['横', '撇', '捺'],
  },
  // 说：大 → 大象 → 大家一起玩
  speak: {
    speech: '请说 大。',
    levels: [
      {
        kind: 'char',
        text: '大',
        pinyin: 'dà',
        line: '请说 大',
        speech: '请说 大。',
        accept: ['打', '搭', '达'],
      },
      {
        kind: 'word',
        text: '大象',
        pinyin: 'dà xiàng',
        line: '请说 大象',
        speech: '请说 大象。',
        accept: ['大相'],
      },
      {
        kind: 'sentence',
        text: '大家一起玩。',
        pinyin: 'dà jiā yì qǐ wán',
        line: '请说 大家一起玩',
        speech: '请说 大家一起玩。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「大」！会读「大象」',
    speech: '太棒了！你已经认识大象的“大”字，还会读大象啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
