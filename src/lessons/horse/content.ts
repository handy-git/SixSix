import type { LessonContent } from '@/content/types'

export const horseContent = {
  id: 'horse',
  char: '马',
  pinyin: 'mǎ',
  map: {
    line: '骑上小木马，认识「马」字吧！',
    lockedLine: '这一关还没开放，先认识「马」字吧！',
    ariaLabel: '小马哒哒跑，认识马字',
  },
  // 玩：小马哒哒跑——点一下小马，它就往前跑一步，扬起尘土
  play: {
    line: '点一点，让小马跑起来',
    speech: '小马哒哒哒，想跑到草地的那一头。点一下小马，让它往前跑一步吧！',
    goal: 3,
    doneSpeech: '小马跑过来啦！这就是小马的马。',
  },
  // 认：先看一遍「马」的笔顺，再把「小马哒哒跑」拆开的字拖回原位
  learn: {
    line: '看一遍「马」怎么写',
    speech: '马，小马的马。先写横折，再写竖折折钩，最后写一横。',
    sentence: '小马哒哒跑',
    doneSpeech: '小马哒哒跑！拼好啦！',
    words: [{ text: '小马' }, { text: '木马' }],
    shape: {
      groups: [[0, 1], [2]],
      tip: '三笔写成一匹小马',
      parts: [
        { text: '横折', name: '第一笔' },
        { text: '竖折折钩', name: '第二笔' },
        { text: '横', name: '第三笔' },
      ],
    },
  },
  // 练：马蹄声 → 看小马 → 看字形，三道题巩固「马」字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：小马的「马」',
        speech: '听，小马哒哒哒地跑。请找出「马」字。',
        distractors: ['牛', '羊', '鸟', '鱼'],
      },
      {
        kind: 'picture',
        line: '看图找字：草地上的小马',
        speech: '草地上站着一匹小马。请找出「马」字。',
        distractors: ['车', '木', '大', '口'],
      },
      {
        kind: 'shape',
        line: '看字形找字：三笔写成「马」',
        speech: '看字形：横折、竖折折钩，最后一横。哪个是「马」字？',
        distractors: ['鸟', '乌', '牛', '年'],
      },
    ],
  },
  // 写：按笔顺描「马」三笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住小马的“马”：先写横折，再写竖折折钩，最后写一横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「马」写出来了',
    strokeNames: ['横折', '竖折折钩', '横'],
  },
  // 说：马 → 小马 → 小马哒哒跑
  speak: {
    speech: '请说 马。',
    levels: [
      {
        kind: 'char',
        text: '马',
        pinyin: 'mǎ',
        line: '请说 马',
        speech: '请说 马。',
        accept: ['妈', '麻', '吗'],
      },
      {
        kind: 'word',
        text: '小马',
        pinyin: 'xiǎo mǎ',
        line: '请说 小马',
        speech: '请说 小马。',
        accept: ['小麻'],
      },
      {
        kind: 'sentence',
        text: '小马哒哒跑。',
        pinyin: 'xiǎo mǎ dā dā pǎo',
        line: '请说 小马哒哒跑',
        speech: '请说 小马哒哒跑。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「马」！',
    speech: '太棒了！你已经认识了小马的“马”！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
