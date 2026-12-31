import type { LessonContent } from '@/content/types'

export const cowContent = {
  id: 'cow',
  char: '牛',
  pinyin: 'niú',
  map: {
    line: '喂小牛吃青草，认识「牛」字吧！',
    lockedLine: '这一关还没开放，先认识「牛」字吧！',
    ariaLabel: '喂小牛吃青草，认识牛字',
  },
  // 玩：牧场喂小牛——把地上的青草拖到小牛嘴边，喂它吃上三丛
  play: {
    line: '把青草喂给小牛',
    speech: '小牛饿啦，想吃青草。把青草拖到小牛嘴边，喂它吃吧，跟着读一遍“牛”。',
    goal: 3,
    doneSpeech: '三丛青草都吃完啦！这就是小牛的“牛”。',
  },
  // 认：先看一遍「牛」的笔顺，再把「小牛爱吃青草」拆开的字拖回原位
  learn: {
    line: '看一遍「牛」怎么写',
    speech: '牛，小牛的牛。先写一撇，再写两横，最后一竖穿下来，像小牛的角和身子。',
    sentence: '小牛爱吃青草',
    doneSpeech: '小牛爱吃青草！拼好啦！',
    words: [{ text: '小牛' }, { text: '牛奶' }],
    shape: {
      groups: [[0], [1, 2], [3]],
      tip: '一撇角 + 两横一竖 = 牛',
      parts: [
        { text: '丿', name: '小牛角', radical: true },
        { text: '两横一竖', name: '牛身子' },
      ],
    },
  },
  // 练：牛主题三题——听牛叫、看草地上的小牛、看字形（撇 + 两横一竖）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听牛叫找字：哞哞的「牛」',
        speech: '听，小牛哞哞叫。请找出「牛」字。',
        distractors: ['扭', '纽', '午', '羊'],
      },
      {
        kind: 'picture',
        line: '看图找字：草地上的小牛',
        speech: '这是草地上的小牛。请找出「牛」字。',
        distractors: ['马', '羊', '日', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：一撇两横一竖',
        speech: '看字形：一撇在上，两横中间，一竖穿下来。哪个是「牛」字？',
        distractors: ['午', '干', '丰', '手'],
      },
    ],
  },
  // 写：按笔顺描「牛」四笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住小牛的“牛”：先写一撇，再写两横，最后一竖。按住红点，跟着笔顺写一写吧。',
    doneLine: '「牛」写出来了',
    strokeNames: ['撇', '横', '横', '竖'],
  },
  // 说：牛 → 小牛 → 小牛爱吃青草
  speak: {
    speech: '请说 牛。',
    levels: [
      {
        kind: 'char',
        text: '牛',
        pinyin: 'niú',
        line: '请说 牛',
        speech: '请说 牛。',
        accept: ['扭', '纽', '午'],
      },
      {
        kind: 'word',
        text: '小牛',
        pinyin: 'xiǎo niú',
        line: '请说 小牛',
        speech: '请说 小牛。',
        accept: ['小扭', '小山'],
      },
      {
        kind: 'sentence',
        text: '小牛爱吃青草。',
        pinyin: 'xiǎo niú ài chī qīng cǎo',
        line: '请说 小牛爱吃青草',
        speech: '请说 小牛爱吃青草。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「牛」！会读「小牛」',
    speech: '太棒了！你已经认识了小牛的“牛”字，还会读小牛啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
