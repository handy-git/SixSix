import type { LessonContent } from '@/content/types'

export const returnContent = {
  id: 'return',
  char: '回',
  pinyin: 'huí',
  map: {
    line: '小鸭回家，认识「回」字吧！',
    lockedLine: '这一关还没开放，先认识「回」字吧！',
    ariaLabel: '小鸭回家，认识回字',
  },
  // 玩：三只小鸭跑出去玩，点一只就摇摇摆摆走回圆圆的小门里，每回一只听一遍「回」
  play: {
    line: '点小鸭，送它回家',
    speech: '三只小鸭跑出去玩啦！点一点小鸭，让它摇摇摆摆走回圆圆的小门里，跟着读一遍“回”。',
    goal: 3,
    doneSpeech: '小鸭都回家啦！这就是回来的“回”。',
  },
  // 认：先看一遍「回」的笔顺，再把「小鸭回家了」拆开的字拖回原位
  learn: {
    line: '看一遍「回」怎么写',
    speech: '回，回来的回。外面一个大口框，里面一个小口，大口套小口就是回。',
    sentence: '小鸭回家了',
    doneSpeech: '小鸭回家了！拼好啦！',
    words: [{ text: '回家' }, { text: '回来' }],
    shape: {
      groups: [[0, 1, 5], [2, 3, 4]],
      tip: '大口套小口，就是回',
      parts: [
        { text: '口', name: '大口框' },
        { text: '口', name: '小口' },
      ],
    },
  },
  // 练：听音找字 → 看图找字（小鸭回家）→ 看字形找字（大口套小口）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：回来的「回」',
        speech: '听一听：回来的“回”字。请把它找出来。',
        // 近形干扰：听辨读音后还要看大口套小口的字形
        distractors: ['田', '日', '口', '吕'],
      },
      {
        kind: 'picture',
        line: '看图找字：小鸭回家',
        speech: '这是小鸭玩累了，走回自己的家。请找出“回”字。',
        distractors: ['门', '鸟', '山', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：大口套小口',
        speech: '看字形：外面一个大口框，里面一个小口。哪个是“回”字？',
        distractors: ['田', '口', '日', '吕'],
      },
    ],
  },
  // 写：六笔描红，先外框竖、横折，再内框竖、横折，最后里面两横
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住回来的“回”：先写外面大口框的竖和横折，再写里面小口的竖和横折，最后写里面两横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「回」写出来了',
    strokeNames: ['竖', '横折', '竖', '横折', '横', '横'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 回。',
    levels: [
      {
        kind: 'char',
        text: '回',
        pinyin: 'huí',
        line: '请说 回',
        speech: '请说 回。',
        accept: ['会', '飞'],
      },
      {
        kind: 'word',
        text: '回家',
        pinyin: 'huí jiā',
        line: '请说 回家',
        speech: '请说 回家。',
      },
      {
        kind: 'sentence',
        text: '小鸭回家了。',
        pinyin: 'xiǎo yā huí jiā le',
        line: '请说 小鸭回家了',
        speech: '请说 小鸭回家了。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「回」！会读「回家」',
    speech: '太棒了！你已经认识回来的“回”字，还会读回家啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
