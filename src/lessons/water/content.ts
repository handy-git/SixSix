import type { LessonContent } from '@/content/types'

export const waterContent = {
  id: 'water',
  char: '水',
  pinyin: 'shuǐ',
  map: {
    line: '帮乌鸦找水喝，认识「水」字吧！',
    lockedLine: '这一关还没开放，先认识「水」字吧！',
    ariaLabel: '乌鸦喝水，认识水字',
  },
  // 玩：乌鸦喝水——把石子拖进瓶子，水位涨上来乌鸦才喝得到水
  play: {
    line: '把石子丢进瓶子',
    speech: '乌鸦口渴了，想喝瓶子里的水。把石子丢进瓶子，水就会升上来啦！',
    goal: 3,
    doneSpeech: '水涨上来啦！乌鸦喝到水了，这就是喝水的水。',
  },
  // 认：先看一遍「水」的笔顺，再把「乌鸦喝水」拆开的字拖回原位
  learn: {
    line: '看一遍「水」怎么写',
    speech: '水，喝水的水。中间是竖钩，左边横撇，右边撇和捺。',
    sentence: '乌鸦喝水',
    doneSpeech: '乌鸦喝水！拼好啦！',
    words: [{ text: '喝水' }, { text: '水果' }],
  },
  // 练：水主题三题——听水滴声、看瓶子里的水、看字形（竖钩 + 水花）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听水滴声：找出「水」',
        speech: '听，滴水的声音。请找出「水」字。',
        distractors: ['永', '冰', '木', '火'],
      },
      {
        kind: 'picture',
        line: '看图找字：瓶子里的水',
        speech: '瓶子里有水，乌鸦靠它解了渴。请找出「水」字。',
        distractors: ['山', '石', '日', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：竖钩加水花',
        speech: '看字形：中间竖钩，两边水花。哪个是「水」字？',
        distractors: ['永', '冰', '木', '火'],
      },
    ],
  },
  // 写：按笔顺描「水」四笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住喝水的“水”：中间竖钩，左边横撇，右边撇和捺。按住红点，跟着笔顺写一写吧。',
    doneLine: '「水」写出来了',
    strokeNames: ['竖钩', '横撇', '撇', '捺'],
  },
  // 说：水 → 喝水 → 乌鸦喝水
  speak: {
    speech: '先读单字，再读词语，最后读一句完整的话。',
    levels: [
      {
        kind: 'char',
        text: '水',
        pinyin: 'shuǐ',
        line: '读单字：水',
        speech: '先读单字：水。',
        accept: ['谁', '睡', '税'],
      },
      {
        kind: 'word',
        text: '喝水',
        pinyin: 'hē shuǐ',
        line: '读词语：喝水',
        speech: '接着读词语：喝水。',
        accept: ['喝谁', '河水'],
      },
      {
        kind: 'sentence',
        text: '乌鸦喝水。',
        line: '读句子：乌鸦喝水',
        speech: '最后读一句完整的话：乌鸦喝水。',
      },
    ],
    successLine: '从单字到词语，再到句子，都读对啦！',
  },
  result: {
    line: '你已经认识了「水」！',
    speech: '太棒了！你已经认识了水！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
