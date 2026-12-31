import type { LessonContent } from '@/content/types'

export const zaiContent = {
  id: 'zai',
  char: '在',
  pinyin: 'zài',
  map: {
    line: '找到小动物在哪里，认识「在」字吧！',
    lockedLine: '这一关还没开放，先认识「在」字吧！',
    ariaLabel: '小动物在哪里，认识在字',
  },
  // 玩：把小动物送到它在的地方——小兔到草地，小鸟到树下，小鱼到池塘
  play: {
    line: '送小动物到它在的地方',
    speech: '小动物们出来玩啦！点一点小动物，送它到自己在的地方吧。',
    goal: 3,
    doneSpeech: '小动物都在自己的地方啦！这就是“在”在哪里的“在”。',
  },
  // 认：看一遍「在」的笔顺，再把「小兔在草地上」拆开的字拖回原位
  learn: {
    line: '看一遍「在」怎么写',
    speech: '在，在哪里的在。先写横和撇，再写一竖，接着横、竖、横，土字旁稳稳在下面。',
    sentence: '小兔在草地上',
    doneSpeech: '小兔在草地上！拼好啦！',
    words: [{ text: '现在' }, { text: '在家' }],
    shape: {
      groups: [[0, 1], [2, 3, 4, 5]],
      tip: '上面横撇头，下面一个土字旁',
      parts: [
        { text: '一丿', name: '横撇头' },
        { text: '土', name: '土字旁', radical: true },
      ],
    },
  },
  // 练：听音找字 → 看草地上的小兔找字 → 看横撇头加土字旁找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：在哪里的「在」',
        speech: '听一听：在哪里的“在”字。请把它找出来。',
        distractors: ['左', '右', '土', '布'],
      },
      {
        kind: 'picture',
        line: '看图找字：小兔在草地上',
        speech: '小兔在草地上玩。请找出“在”字。',
        distractors: ['草', '地', '花', '树'],
      },
      {
        kind: 'shape',
        line: '看字形找字：横撇头加土字旁',
        speech: '看字形：上面横撇头，下面土字旁。哪个是“在”字？',
        distractors: ['左', '右', '土', '才'],
      },
    ],
  },
  // 写：六笔描红，横、撇、竖、横、竖、横
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住在哪里的“在”：先写横、撇，再写一竖，接着横、竖、横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「在」写出来了',
    strokeNames: ['横', '撇', '竖', '横', '竖', '横'],
  },
  // 说：在 → 现在 → 小兔在草地上
  speak: {
    speech: '请说 在。',
    levels: [
      {
        kind: 'char',
        text: '在',
        pinyin: 'zài',
        line: '请说 在',
        speech: '请说 在。',
        accept: ['再', '载', '崽'],
      },
      {
        kind: 'word',
        text: '现在',
        pinyin: 'xiàn zài',
        line: '请说 现在',
        speech: '请说 现在。',
      },
      {
        kind: 'sentence',
        text: '小兔在草地上',
        pinyin: 'xiǎo tù zài cǎo dì shàng',
        line: '请说 小兔在草地上',
        speech: '请说 小兔在草地上。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「在」！会说「现在」',
    speech: '太棒了！你已经认识在哪里的“在”字，还会说现在啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
