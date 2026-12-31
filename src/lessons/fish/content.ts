import type { LessonContent } from '@/content/types'

export const fishContent = {
  id: 'fish',
  char: '鱼',
  pinyin: 'yú',
  map: {
    line: '池塘喂小鱼，认识「鱼」字吧！',
    lockedLine: '这一关还没开放，先认识「鱼」字吧！',
    ariaLabel: '池塘喂小鱼，认识鱼字',
  },
  // 玩：池塘里的小鱼饿了，点一点水面上的鱼食喂给它
  play: {
    line: '点一点鱼食，喂给小鱼',
    speech: '池塘里的小鱼游来游去，肚子饿啦！点一点水面上的鱼食，喂给小鱼吃吧。',
    goal: 3,
    doneSpeech: '三条小鱼都吃饱啦！它们都是小鱼的鱼。',
  },
  // 认：先看一遍「鱼」的笔顺，再把「小鱼水里游」拆开的字拖回原位
  learn: {
    line: '看一遍「鱼」怎么写',
    speech: '鱼，小鱼的鱼。上面是刀字头，中间是田，下面还有一横。',
    sentence: '小鱼水里游',
    doneSpeech: '小鱼水里游！拼好啦！',
    words: [{ text: '小鱼' }, { text: '金鱼' }],
    shape: {
      groups: [[0, 1], [2, 3, 4, 5, 6], [7]],
      tip: '刀字头 + 田 + 一 = 鱼',
      parts: [
        { text: '⺈', name: '刀字头', radical: true },
        { text: '田', name: '田' },
        { text: '一', name: '横' },
      ],
    },
  },
  // 练：鱼主题三题——听吐泡泡声、看池塘里的小鱼、看字形（刀字头 + 田 + 一横）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听吐泡泡声：找出「鱼」',
        speech: '听，小鱼吐泡泡的声音。请找出「鱼」字。',
        distractors: ['鸟', '龟', '羊', '马'],
      },
      {
        kind: 'picture',
        line: '看图找字：池塘里的小鱼',
        speech: '池塘里游着一条小鱼。请找出「鱼」字。',
        distractors: ['日', '月', '石', '山'],
      },
      {
        kind: 'shape',
        line: '看字形找字：刀字头加田',
        speech: '看字形：上面刀字头，中间一个田，下面一横。哪个是「鱼」字？',
        distractors: ['田', '鸟', '龟', '马'],
      },
    ],
  },
  // 写：按笔顺描「鱼」八笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住小鱼的“鱼”：先写刀字头，再写中间的田，最后下面一横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「鱼」写出来了',
    strokeNames: ['撇', '横撇', '竖', '横折', '横', '竖', '横', '横'],
  },
  // 说：鱼 → 小鱼 → 小鱼水里游
  speak: {
    speech: '请说 鱼。',
    levels: [
      {
        kind: 'char',
        text: '鱼',
        pinyin: 'yú',
        line: '请说 鱼',
        speech: '请说 鱼。',
        accept: ['于', '余', '渔', '雨'],
      },
      {
        kind: 'word',
        text: '小鱼',
        pinyin: 'xiǎo yú',
        line: '请说 小鱼',
        speech: '请说 小鱼。',
        accept: ['小余', '小雨'],
      },
      {
        kind: 'sentence',
        text: '小鱼水里游。',
        pinyin: 'xiǎo yú shuǐ lǐ yóu',
        line: '请说 小鱼水里游',
        speech: '请说 小鱼水里游。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「鱼」！',
    speech: '太棒了！你已经认识了小鱼的鱼！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
