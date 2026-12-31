import type { LessonContent } from '@/content/types'

export const outContent = {
  id: 'out',
  char: '出',
  pinyin: 'chū',
  map: {
    line: '太阳出来啦，认识「出」字吧！',
    lockedLine: '这一关还没开放，先认识「出」字吧！',
    ariaLabel: '太阳出来啦，认识出字',
  },
  // 玩：叫小动物出门——点一点躲在山后的小动物，它们一个个走出来，太阳也钻出山
  play: {
    line: '点一点，叫小动物出门玩',
    speech: '太阳要出来啦，山坡后面躲着三只小动物。点一点，叫它们走出来一起玩吧！',
    goal: 3,
    doneSpeech: '小动物都出来啦！太阳也钻出来了，这就是出来的出。',
  },
  // 认：先看一遍「出」的笔顺，再把「太阳出来啦」拆开的字拖回原位
  learn: {
    line: '看一遍「出」怎么写',
    speech: '出，出来的出。两座小山叠在一起，一竖一竖把它们连起来。',
    sentence: '太阳出来啦',
    doneSpeech: '太阳出来啦！拼好啦！',
    words: [{ text: '出来' }, { text: '出门' }],
    shape: {
      groups: [[0, 1, 2, 3, 4]],
      tip: '两座小山叠起来，就是出',
      parts: [
        { text: '山', name: '小山在上' },
        { text: '山', name: '小山在下' },
      ],
    },
  },
  // 练：出主题三题——听音找字 → 看太阳钻出山 → 看两座小山叠起来
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：出来的「出」',
        speech: '听一听：出来的“出”字。请把它找出来。',
        distractors: ['山', '生', '串', '击'],
      },
      {
        kind: 'picture',
        line: '看图找字：太阳钻出山',
        speech: '太阳从山后面钻出来啦。请找出“出”字。',
        distractors: ['日', '月', '山', '石'],
      },
      {
        kind: 'shape',
        line: '看字形找字：两座小山叠起来',
        speech: '看字形：两座小山叠在一起。哪个是“出”字？',
        distractors: ['山', '生', '击', '土'],
      },
    ],
  },
  // 写：五笔描「出」：竖折、竖、竖、竖折、竖
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住出来的“出”：先写上面的竖折和竖，再写下面的竖折和竖，最后一竖串起来。按住红点，跟着笔顺写一写吧。',
    doneLine: '「出」写出来了',
    strokeNames: ['竖折', '竖', '竖', '竖折', '竖'],
  },
  // 说：出 → 出来 → 太阳出来啦
  speak: {
    speech: '请说 出。',
    levels: [
      {
        kind: 'char',
        text: '出',
        pinyin: 'chū',
        line: '请说 出',
        speech: '请说 出。',
        accept: ['初', '除', '触'],
      },
      {
        kind: 'word',
        text: '出来',
        pinyin: 'chū lái',
        line: '请说 出来',
        speech: '请说 出来。',
        accept: ['初来'],
      },
      {
        kind: 'sentence',
        text: '太阳出来啦。',
        pinyin: 'tài yáng chū lái la',
        line: '请说 太阳出来啦',
        speech: '请说 太阳出来啦。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「出」！会读「出来」',
    speech: '太棒了！你已经认识出来的“出”字，还会读出来啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
