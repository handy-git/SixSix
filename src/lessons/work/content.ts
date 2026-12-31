import type { LessonContent } from '@/content/types'

export const workContent = {
  id: 'work',
  char: '工',
  pinyin: 'gōng',
  map: {
    line: '认识小工人，认识「工」',
    lockedLine: '这一关还没开放，先认识「工」字吧！',
    ariaLabel: '认识小工人，认识工字',
  },
  // 玩：三块木板散在四周，点一下就搭到工作台上，跟着读一遍「工」
  play: {
    line: '把木板搭成小工作台',
    speech: '小工人要搭工作台啦！点一点旁边的木板，把它搭到架子上，跟着读一遍“工”。',
    goal: 3,
    doneSpeech: '三块木板都搭好啦！这就是工人的“工”。',
  },
  // 认：先看一遍「工」的笔顺，再把「工人在干活」拆开的字拖回原位
  learn: {
    line: '看一遍「工」怎么写',
    speech: '工，工人的工。上面一横，中间一竖，下面一横。',
    sentence: '工人在干活',
    doneSpeech: '工人在干活！拼好啦！',
    words: [{ text: '工人' }, { text: '工厂' }],
    shape: {
      groups: [[0], [1], [2]],
      tip: '横 + 竖 + 横 = 工',
      parts: [
        { text: '一', name: '上横' },
        { text: '丨', name: '竖' },
        { text: '一', name: '下横' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：工人的「工」',
        speech: '听一听：工人的“工”字。请把它找出来。',
        // 近音干扰：听辨读音之后还要看字形，才找得到三笔拼成的“工”
        distractors: ['公', '左', '土', '上'],
      },
      {
        kind: 'picture',
        line: '看图找字：戴安全帽的工人',
        speech: '这是戴着安全帽干活的工人。请找出工人的“工”字。',
        // 不用“安全帽”“干活”等画面词里的字做干扰项，避免图片语义把孩子带到错误答案
        distractors: ['人', '厂', '木', '干'],
      },
      {
        kind: 'shape',
        line: '看字形找字：上横、竖、下横',
        speech: '看字形：上面一横，中间一竖，下面一横。哪个是工人的“工”字？',
        distractors: ['土', '干', '王', '上'],
      },
    ],
  },
  // 写：按笔顺描红，感受上横、中竖、下横的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住工人的“工”：先写上面一横，再写中间一竖，最后写下面一横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「工」写出来了',
    strokeNames: ['横', '竖', '横'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 工。',
    levels: [
      {
        kind: 'char',
        text: '工',
        pinyin: 'gōng',
        line: '请说 工',
        speech: '请说 工。',
        accept: ['公'],
      },
      {
        kind: 'word',
        text: '工人',
        pinyin: 'gōng rén',
        line: '请说 工人',
        speech: '请说 工人。',
        accept: ['公人'],
      },
      {
        kind: 'sentence',
        text: '工人在干活。',
        pinyin: 'gōng rén zài gàn huó',
        line: '请说 工人在干活',
        speech: '请说 工人在干活。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「工」！会读「工人」',
    speech: '太棒了！你已经认识了工人的“工”字，还会读工人啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
