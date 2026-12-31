import type { LessonContent } from '@/content/types'

export const whiteContent = {
  id: 'white',
  char: '白',
  pinyin: 'bái',
  map: {
    line: '看白云朵朵，认识「白」字吧！',
    lockedLine: '这一关还没开放，先认识「白」字吧！',
    ariaLabel: '看白云朵朵，认识白字',
  },
  // 玩：把三朵灰云擦得白白的，每擦一朵听一遍「白」
  play: {
    line: '把灰云擦成白云',
    speech: '天上飘着几朵灰云！点一点把它们擦得白白的，跟着读一遍“白”。',
    goal: 3,
    doneSpeech: '云朵都变得白白的啦！这就是白云的“白”。',
  },
  // 认：看一遍「白」的笔顺，再把「白白的云朵」拆开的字拖回原位
  learn: {
    line: '看一遍「白」怎么写',
    speech: '白，白云的白。一撇在左边，一个方框围起来，里面两横排整齐。',
    sentence: '白白的云朵',
    doneSpeech: '白白的云朵！拼好啦！',
    words: [{ text: '白云' }, { text: '白天' }],
    shape: {
      groups: [[0], [1, 2, 3, 4]],
      tip: '一撇加方框，里面两横 = 白',
      parts: [{ text: '白', name: '撇和方框' }],
    },
  },
  // 练：听音找字 → 看白云找字 → 看方框两横找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：白云的「白」',
        speech: '听一听：白云的“白”字。请把它找出来。',
        distractors: ['日', '目', '自', '百'],
      },
      {
        kind: 'picture',
        line: '看图找字：天上的白云',
        speech: '这是天上白白的云朵。请找出“白”字。',
        distractors: ['云', '雨', '雪', '水'],
      },
      {
        kind: 'shape',
        line: '看字形找字：方框里两横',
        speech: '看字形：左边一撇，一个方框，里面两横排整齐。哪个是“白”字？',
        distractors: ['目', '自', '百', '口'],
      },
    ],
  },
  // 写：五笔描红，先撇，再竖和横折围方框，最后里面两横
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住白云的“白”：先写左边一撇，再写竖和横折围成方框，最后写里面两横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「白」写出来了',
    strokeNames: ['撇', '竖', '横折', '横', '横'],
  },
  // 说：白 → 白云 → 白白的云朵
  speak: {
    speech: '请说 白。',
    levels: [
      {
        kind: 'char',
        text: '白',
        pinyin: 'bái',
        line: '请说 白',
        speech: '请说 白。',
        accept: ['百', '北', '摆'],
      },
      {
        kind: 'word',
        text: '白云',
        pinyin: 'bái yún',
        line: '请说 白云',
        speech: '请说 白云。',
      },
      {
        kind: 'sentence',
        text: '白白的云朵。',
        pinyin: 'bái bái de yún duǒ',
        line: '请说 白白的云朵',
        speech: '请说 白白的云朵。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「白」！会读「白云」',
    speech: '太棒了！你已经认识白云的“白”字，还会读白云啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
