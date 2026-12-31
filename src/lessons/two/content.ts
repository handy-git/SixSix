import type { LessonContent } from '@/content/types'

export const twoContent = {
  id: 'two',
  char: '二',
  pinyin: 'èr',
  map: {
    line: '数一数二，认识「二」字吧！',
    lockedLine: '这一关还没开放，先认识「二」字吧！',
    ariaLabel: '两根胡萝卜，认识二字',
  },
  // 玩：两根胡萝卜送给小兔，一根一根放到小兔的木盘上
  play: {
    line: '把胡萝卜送给小兔',
    speech: '小兔子肚子饿啦。这里有两根胡萝卜，一根一根送给小兔吧！',
    goal: 2,
    doneSpeech: '两根胡萝卜都送给小兔啦！这就是一二的二。',
  },
  // 认：先看一遍「二」的笔顺，再把「一加一等于二」拆开的字拖回原位
  learn: {
    line: '看一遍「二」怎么写',
    speech: '二，一二的二。上面短横，下面长横，两横排整齐。',
    sentence: '一加一等于二',
    doneSpeech: '一加一等于二！拼好啦！',
    words: [{ text: '二月' }, { text: '十二' }],
    shape: {
      groups: [[0], [1]],
      tip: '两横排整齐，上短下长',
      parts: [
        { text: '一', name: '上面短横' },
        { text: '一', name: '下面长横' },
      ],
    },
  },
  // 练：两根胡萝卜主题三题——听数两声、看盘里两根胡萝卜、看两横字形
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听一听：找出「二」',
        speech: '听，小兔数了两声。请找出「二」字。',
        distractors: ['一', '三', '十', '八'],
      },
      {
        kind: 'picture',
        line: '看图找字：盘里两根胡萝卜',
        speech: '木盘里有两根胡萝卜。请找出「二」字。',
        distractors: ['一', '三', '月', '木'],
      },
      {
        kind: 'shape',
        line: '看字形找字：两横排整齐',
        speech: '看字形：上面短横，下面长横。哪个是「二」字？',
        distractors: ['一', '三', '工', '土'],
      },
    ],
  },
  // 写：按笔顺描「二」两横
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住一二的“二”：先写上面的短横，再写下面的长横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「二」写出来了',
    strokeNames: ['横', '横'],
  },
  // 说：二 → 二月 → 一加一等于二
  speak: {
    speech: '请说 二。',
    levels: [
      {
        kind: 'char',
        text: '二',
        pinyin: 'èr',
        line: '请说 二',
        speech: '请说 二。',
        accept: ['耳', '儿'],
      },
      {
        kind: 'word',
        text: '二月',
        pinyin: 'èr yuè',
        line: '请说 二月',
        speech: '请说 二月。',
        accept: ['儿月'],
      },
      {
        kind: 'sentence',
        text: '一加一等于二。',
        pinyin: 'yī jiā yī děng yú èr',
        line: '请说 一加一等于二',
        speech: '请说 一加一等于二。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「二」！',
    speech: '太棒了！你已经认识了二！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
