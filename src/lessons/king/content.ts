import type { LessonContent } from '@/content/types'

export const kingContent = {
  id: 'king',
  char: '王',
  pinyin: 'wáng',
  map: {
    line: '给大王戴上王冠，认识「王」字吧！',
    lockedLine: '这一关还没开放，先认识「王」字吧！',
    ariaLabel: '给大王戴王冠，认识王字',
  },
  // 玩：森林大王的王冠上散落了三颗宝石，点一点把宝石镶回王冠
  play: {
    line: '给大王镶王冠宝石',
    speech: '森林里的老虎大王要出门啦！点一点地上的宝石，把它们镶到大王的王冠上，跟着读一遍「王」。',
    goal: 3,
    doneSpeech: '王冠戴好啦！老虎是森林里的大王，这就是大王的「王」。',
  },
  // 认：先看一遍「王」的笔顺，再把「老虎是大王」拆开的字拖回原位
  learn: {
    line: '看一遍「王」怎么写',
    speech: '王，大王的王。三横一竖，上面两横短，下面一横长，竖画写在中间。',
    sentence: '老虎是大王',
    doneSpeech: '老虎是大王！拼好啦！',
    words: [{ text: '大王' }, { text: '国王' }],
    shape: {
      groups: [[0, 1, 3], [2]],
      tip: '三横一竖 = 王',
      parts: [
        { text: '三横', name: '三横' },
        { text: '一竖', name: '中间竖' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：大王的「王」',
        speech: '听一听：大王的“王”字。请把它找出来。',
        // 近音干扰：听辨读音之后还要看字形，才找得到三横一竖的“王”
        distractors: ['网', '往', '忘', '汪'],
      },
      {
        kind: 'picture',
        line: '看图找字：森林里的大王',
        speech: '这是森林里的老虎大王。请找出大王的“王”字。',
        distractors: ['山', '石', '日', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：三横一竖',
        speech: '看字形：三横一竖，竖画立在中间。哪个是大王的“王”字？',
        distractors: ['干', '土', '三', '玉'],
      },
    ],
  },
  // 写：四笔描红，两横 → 竖 → 底横
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住大王的“王”：先写上面两横，再写中间一竖，最后写下面最长的一横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「王」写出来了',
    strokeNames: ['横', '横', '竖', '横'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 王。',
    levels: [
      {
        kind: 'char',
        text: '王',
        pinyin: 'wáng',
        line: '请说 王',
        speech: '请说 王。',
        accept: ['网', '往', '忘', '汪'],
      },
      {
        kind: 'word',
        text: '大王',
        pinyin: 'dà wáng',
        line: '请说 大王',
        speech: '请说 大王。',
        accept: ['大网'],
      },
      {
        kind: 'sentence',
        text: '老虎是大王',
        pinyin: 'lǎo hǔ shì dà wáng',
        line: '请说 老虎是大王',
        speech: '请说 老虎是大王。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「王」！会读「大王」',
    speech: '太棒了！你已经认识了大王的“王”字，还会读大王啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
