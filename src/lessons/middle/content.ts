import type { LessonContent } from '@/content/types'

export const middleContent = {
  id: 'middle',
  char: '中',
  pinyin: 'zhōng',
  map: {
    line: '找一找正中间，认识「中」字吧！',
    lockedLine: '这一关还没开放，先认识「中」字吧！',
    ariaLabel: '找一找正中间，认识中字',
  },
  // 玩：三个小动物排队站好，点一站在正中间的小动物
  play: {
    line: '找出站在正中间的小动物',
    speech: '三个小动物排队站好啦！点一站在正中间的小动物，跟着读一遍“中”。',
    goal: 3,
    doneSpeech: '找到正中间啦！这就是中间的“中”。',
  },
  // 认：看一遍「中」的笔顺，再把「我站在正中间」拆开的字拖回原位
  learn: {
    line: '看一遍「中」怎么写',
    speech: '中，中间的中。先写中间一竖，再写横折，里面一横，最后一竖穿到底。',
    sentence: '我站在正中间',
    doneSpeech: '我站在正中间！拼好啦！',
    words: [{ text: '中间' }, { text: '中心' }],
    shape: {
      groups: [[0, 1, 2], [3]],
      tip: '扁扁的门框，里面一横，一竖从中间穿过去',
      parts: [{ text: '中', name: '门框加一竖' }],
    },
  },
  // 练：听音找字 → 看队伍正中间的小动物找字 → 看门框穿一竖的字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：中间的「中」',
        speech: '听一听：中间的“中”字。请把它找出来。',
        distractors: ['口', '日', '木', '目'],
      },
      {
        kind: 'picture',
        line: '看图找字：队伍正中间的小动物',
        speech: '小动物们站成一排，有一只站在正中间。请找出“中”字。',
        distractors: ['山', '水', '日', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：门框穿一竖',
        speech: '看字形：扁扁的门框，里面一横，一竖从中间穿过去。哪个是“中”字？',
        distractors: ['口', '日', '申', '串'],
      },
    ],
  },
  // 写：四笔描红，先竖，再横折，再横，最后竖穿到底
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住中间的“中”：先写中间一竖，再写横折，接着写里面一横，最后一竖穿到底。按住红点，跟着笔顺写一写吧。',
    doneLine: '「中」写出来了',
    strokeNames: ['竖', '横折', '横', '竖'],
  },
  // 说：中 → 中间 → 我站在正中间
  speak: {
    speech: '请说 中。',
    levels: [
      {
        kind: 'char',
        text: '中',
        pinyin: 'zhōng',
        line: '请说 中',
        speech: '请说 中。',
        accept: ['钟', '终', '忠'],
      },
      {
        kind: 'word',
        text: '中间',
        pinyin: 'zhōng jiān',
        line: '请说 中间',
        speech: '请说 中间。',
        accept: ['钟间'],
      },
      {
        kind: 'sentence',
        text: '我站在正中间',
        pinyin: 'wǒ zhàn zài zhèng zhōng jiān',
        line: '请说 我站在正中间',
        speech: '请说 我站在正中间。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「中」！会读「中间」',
    speech: '太棒了！你已经认识中间的“中”字，还会读中间啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
