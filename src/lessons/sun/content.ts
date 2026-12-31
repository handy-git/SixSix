import type { LessonContent } from '@/content/types'

export const sunContent = {
  id: 'sun',
  char: '日',
  pinyin: 'rì',
  map: {
    line: '看看日出，认识「日」字吧！',
    lockedLine: '这一关还没开放，先认识「日」字吧！',
    ariaLabel: '看看日出，认识日字',
  },
  // 玩：日出东升——点一点绕着太阳的霞光，太阳就从山后往上升一截，跟着读一遍「日」
  play: {
    line: '点一点，太阳升起来',
    speech: '太阳公公还躲在山后面呢！点一点绕着太阳的霞光，让它慢慢升起来，跟着读一遍“日”。',
    goal: 3,
    doneSpeech: '太阳升起来啦！这就是日出的“日”。',
  },
  // 认：先看一遍「日」的笔顺，再把「日出东方红」拆开的字拖回原位
  learn: {
    line: '看一遍「日」怎么写',
    speech: '日，太阳的日。先写左边一竖，再写横折，然后里面一横，最后底下一横，方方的一个小日子。',
    sentence: '日出东方红',
    doneSpeech: '日出东方红！拼好啦！',
    words: [{ text: '日出' }, { text: '日光' }],
    shape: {
      groups: [[0, 1], [2, 3]],
      tip: '方方的小日子，里面藏着一横',
      parts: [{ text: '日', name: '方方的小日子' }],
    },
  },
  // 练：听音找字 → 看红红的太阳找字 → 看方方正正的字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：日出的「日」',
        speech: '听一听：日出的“日”字。请把它找出来。',
        distractors: ['目', '口', '月', '田'],
      },
      {
        kind: 'picture',
        line: '看图找字：红红的太阳',
        speech: '这是天上红红的太阳。请找出“日”字。',
        distractors: ['月', '星', '云', '火'],
      },
      {
        kind: 'shape',
        line: '看字形找字：方方的小日子',
        speech: '看字形：方方的小日子，里面藏着一横。哪个是“日”字？',
        distractors: ['目', '口', '田', '白'],
      },
    ],
  },
  // 写：四笔描红，先左竖，再横折，然后里面一横，最后底下一横
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住太阳的“日”：先写左边一竖，再写横折，然后写里面一横，最后写底下一横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「日」写出来了',
    strokeNames: ['竖', '横折', '横', '横'],
  },
  // 说：日 → 日出 → 日出东方红
  speak: {
    speech: '请说 日。',
    levels: [
      {
        kind: 'char',
        text: '日',
        pinyin: 'rì',
        line: '请说 日',
        speech: '请说 日。',
        accept: ['入', '目'],
      },
      {
        kind: 'word',
        text: '日出',
        pinyin: 'rì chū',
        line: '请说 日出',
        speech: '请说 日出。',
      },
      {
        kind: 'sentence',
        text: '日出东方红',
        pinyin: 'rì chū dōng fāng hóng',
        line: '请说 日出东方红',
        speech: '请说 日出东方红。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「日」！会读「日出」',
    speech: '太棒了！你已经认识太阳的“日”字，还会读日出啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
