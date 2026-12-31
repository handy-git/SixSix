import type { LessonContent } from '@/content/types'

export const airContent = {
  id: 'air',
  char: '气',
  pinyin: 'qì',
  map: {
    line: '松松手，放气球，认识「气」字吧！',
    lockedLine: '这一关还没开放，先认识「气」字吧！',
    ariaLabel: '松开气球，认识气字',
  },
  // 玩：点一点拴在草地上的小气球，松开手让它们飞上天
  play: {
    line: '松松手，把气球放上天',
    speech: '草地上拴着三只小气球。点一点气球，松开手，让它们飞上天吧。',
    goal: 3,
    doneSpeech: '三只气球都飞上天啦！气球的气，就是这个气字。',
  },
  // 认：先看一遍「气」的笔顺，再把「气球飞上天」拆开的字拖回原位
  learn: {
    line: '看一遍「气」怎么写',
    speech: '气，气球的气。先写一撇，再写两横，最后横折弯钩把它兜住。',
    sentence: '气球飞上天',
    doneSpeech: '气球飞上天！拼好啦！',
    words: [{ text: '气球' }, { text: '空气' }],
    shape: {
      groups: [[0], [1, 2], [3]],
      tip: '撇 + 两横 + 横折弯钩 = 气',
      parts: [
        { text: '丿', name: '撇', radical: true },
        { text: '一', name: '横' },
        { text: '一', name: '横' },
        { text: '乙', name: '横折弯钩' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：气球的「气」',
        speech: '听一听：气球的“气”字。请把它找出来。',
        distractors: ['飞', '汽', '乞', '吃'],
      },
      {
        kind: 'picture',
        line: '看图找字：小气球的「气」',
        speech: '这是小气球。请找出气球的“气”字。',
        distractors: ['云', '马', '日', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：一撇两横加横折弯钩',
        speech: '看字形：一撇、两横，再横折弯钩。哪个是气球的“气”字？',
        distractors: ['飞', '乞', '汽', '吃'],
      },
    ],
  },
  // 写：按笔顺描红，感受撇、两横、横折弯钩的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住气球的“气”：先写撇，再写横，接着写横，最后横折弯钩。按住红点，跟着笔顺写一写吧。',
    doneLine: '「气」写出来了',
    strokeNames: ['撇', '横', '横', '横折弯钩'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 气。',
    levels: [
      {
        kind: 'char',
        text: '气',
        pinyin: 'qì',
        line: '请说 气',
        speech: '请说 气。',
        accept: ['汽', '乞', '起'],
      },
      {
        kind: 'word',
        text: '气球',
        pinyin: 'qì qiú',
        line: '请说 气球',
        speech: '请说 气球。',
        accept: ['汽球'],
      },
      {
        kind: 'sentence',
        text: '气球飞上天。',
        pinyin: 'qì qiú fēi shàng tiān',
        line: '请说 气球飞上天',
        speech: '请说 气球飞上天。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「气」！会读「气球」',
    speech: '太棒了！你已经认识了气球的“气”字，还会读气球啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
