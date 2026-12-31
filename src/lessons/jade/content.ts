import type { LessonContent } from '@/content/types'

export const jadeContent = {
  id: 'jade',
  char: '玉',
  pinyin: 'yù',
  map: {
    line: '认识玉石，认识「玉」字吧！',
    lockedLine: '这一关还没开放，先认识「玉」字吧！',
    ariaLabel: '认识玉石，认识玉字',
  },
  // 玩：点一点蒙尘的小石头，磨成温润发亮的玉石
  play: {
    line: '磨亮玉石，认识「玉」',
    speech: '看一看：三块蒙着灰尘的小石头，点一点把它们磨亮，就变成温润的玉石啦。',
    goal: 3,
    doneSpeech: '三块玉石都磨亮啦！它们都是玉石的玉。',
  },
  // 认：先看一遍「玉」的笔顺，再把「玉石亮晶晶」拆开的字拖回原位
  learn: {
    line: '看一遍「玉」怎么写',
    speech: '玉，玉石的玉。三横一竖，最后加一点。',
    sentence: '玉石亮晶晶',
    doneSpeech: '玉石亮晶晶！拼好啦！',
    words: [{ text: '玉石' }, { text: '玉米' }],
    shape: {
      groups: [[0, 1, 2, 3], [4]],
      tip: '王 + 点 = 玉',
      parts: [
        { text: '王', name: '王' },
        { text: '丶', name: '点' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：玉石的「玉」',
        speech: '听一听：玉石的“玉”字。请把它找出来。',
        // 近音干扰：听辨读音之后还要看字形，才找得到带点的“玉”
        distractors: ['雨', '鱼', '月', '王'],
      },
      {
        kind: 'picture',
        line: '看图找字：玉石的「玉」',
        speech: '这是玉石。请找出玉石的“玉”字。',
        // 不用“石”等玉石词语里的字做干扰项，避免图片语义把孩子带到错误答案
        distractors: ['日', '月', '山', '水'],
      },
      {
        kind: 'shape',
        line: '看字形找字：王 + 点',
        speech: '看字形：前面是“王”，最后加一点“丶”。哪个是玉石的“玉”字？',
        distractors: ['王', '五', '主', '生'],
      },
    ],
  },
  // 写：按笔顺描红，感受三横一竖加一点的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住玉石的“玉”：三横一竖，最后加一点。按住红点，跟着笔顺写一写吧。',
    doneLine: '「玉」写出来了',
    strokeNames: ['横', '横', '竖', '横', '点'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 玉。',
    levels: [
      {
        kind: 'char',
        text: '玉',
        pinyin: 'yù',
        line: '请说 玉',
        speech: '请说 玉。',
        accept: ['雨', '鱼', '月', '于'],
      },
      {
        kind: 'word',
        text: '玉石',
        pinyin: 'yù shí',
        line: '请说 玉石',
        speech: '请说 玉石。',
        accept: ['雨石', '鱼石'],
      },
      {
        kind: 'sentence',
        text: '玉石亮晶晶。',
        pinyin: 'yù shí liàng jīng jīng',
        line: '请说 玉石亮晶晶',
        speech: '请说 玉石亮晶晶。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「玉」！会读「玉石」',
    speech: '太棒了！你已经认识了玉石的“玉”字，还会读玉石啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
