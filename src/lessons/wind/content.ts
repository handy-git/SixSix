import type { LessonContent } from '@/content/types'

export const windContent = {
  id: 'wind',
  char: '风',
  pinyin: 'fēng',
  map: {
    line: '追着小风车，认识「风」字吧！',
    lockedLine: '这一关还没开放，先认识「风」字吧！',
    ariaLabel: '追着小风车，认识风字',
  },
  // 玩：点一点小风车，吹吹风让风车转起来，反复磨耳朵
  play: {
    line: '吹吹风，让小风车转起来',
    speech: '风来啦！点一点小风车，让风把它吹得转起来吧。',
    goal: 3,
    doneSpeech: '三个小风车都转起来啦！它们都是大风的风。',
  },
  // 认：先看一遍「风」的笔顺，再把「风吹风车转」拆开的字拖回原位
  learn: {
    line: '看一遍「风」怎么写',
    speech: '风，大风的风。外面是几字框，里面一撇一点。',
    sentence: '风吹风车转',
    doneSpeech: '风吹风车转！拼好啦！',
    words: [{ text: '风车' }, { text: '大风' }],
    shape: {
      groups: [[0, 1], [2, 3]],
      tip: '几字框 + 撇 + 点 = 风',
      parts: [
        { text: '几', name: '几字框', radical: true },
        { text: '丿', name: '撇' },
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
        line: '听音找字：大风的「风」',
        speech: '听一听：大风的“风”字。请把它找出来。',
        distractors: ['凤', '凡', '冈', '飞'],
      },
      {
        kind: 'picture',
        line: '看图找字：小风车的「风」',
        speech: '这是小风车。请找出风车的“风”字。',
        distractors: ['云', '马', '日', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：几字框加撇点',
        speech: '看字形：外面是几字框，里面一撇一点。哪个是大风的“风”字？',
        distractors: ['凤', '凡', '飞', '冈'],
      },
    ],
  },
  // 写：按笔顺描红，感受外框内撇点的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住大风的“风”：先写撇，再写横斜钩，接着撇，最后写点。按住红点，跟着笔顺写一写吧。',
    doneLine: '「风」写出来了',
    strokeNames: ['撇', '横斜钩', '撇', '点'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 风。',
    levels: [
      {
        kind: 'char',
        text: '风',
        pinyin: 'fēng',
        line: '请说 风',
        speech: '请说 风。',
        accept: ['凤', '枫', '封'],
      },
      {
        kind: 'word',
        text: '风车',
        pinyin: 'fēng chē',
        line: '请说 风车',
        speech: '请说 风车。',
        accept: ['封车'],
      },
      {
        kind: 'sentence',
        text: '风吹风车转。',
        pinyin: 'fēng chuī fēng chē zhuǎn',
        line: '请说 风吹风车转',
        speech: '请说 风吹风车转。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「风」！会读「风车」',
    speech: '太棒了！你已经认识了大风的“风”字，还会读风车啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
