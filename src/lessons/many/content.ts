import type { LessonContent } from '@/content/types'

export const manyContent = {
  id: 'many',
  char: '多',
  pinyin: 'duō',
  map: {
    line: '花园里花儿真多，认识「多」字吧！',
    lockedLine: '这一关还没开放，先认识「多」字吧！',
    ariaLabel: '花儿真多，认识多字',
  },
  // 玩：花园开花——点一点花苞，一朵接一朵开出许多小花
  play: {
    line: '点一点，开出许多小花',
    speech: '花园里有几朵小花苞。点一点花苞，让它们一朵接一朵开出来吧！',
    goal: 3,
    doneSpeech: '花儿开得多多的！这就是多少的“多”。',
  },
  // 认：先看一遍「多」的笔顺，再把「花儿真多」拆开的字拖回原位
  learn: {
    line: '看一遍「多」怎么写',
    speech: '多，多少的多。上面一个夕，下面一个夕，两个夕叠在一起。',
    sentence: '花儿真多',
    doneSpeech: '花儿真多！拼好啦！',
    words: [{ text: '许多' }, { text: '多少' }],
    shape: {
      groups: [[0, 1, 2], [3, 4, 5]],
      tip: '两个夕叠在一起，就是许多的多',
      parts: [{ text: '夕', name: '上面一个夕' }, { text: '夕', name: '下面一个夕' }],
    },
  },
  // 练：多字主题三题——听音找字、看许多小花找字、看字形（两个夕叠起来）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：许多的「多」',
        speech: '听一听：许多的“多”字。请把它找出来。',
        distractors: ['夕', '大', '小', '儿'],
      },
      {
        kind: 'picture',
        line: '看图找字：许多小花',
        speech: '花园里开着许多小花。请找出“多”字。',
        distractors: ['山', '水', '日', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：两个夕叠起来',
        speech: '看字形：上面一个夕，下面一个夕，叠在一起。哪个是“多”字？',
        distractors: ['夕', '大', '小', '出'],
      },
    ],
  },
  // 写：按笔顺描「多」六笔（上下两个夕）
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech:
      '记住多少的“多”：先写上面的夕，撇、横撇、点；再写下面的夕，撇、横撇、点。按住红点，跟着笔顺写一写吧。',
    doneLine: '「多」写出来了',
    strokeNames: ['撇', '横撇', '点', '撇', '横撇', '点'],
  },
  // 说：多 → 许多 → 许多好朋友
  speak: {
    speech: '请说 多。',
    levels: [
      {
        kind: 'char',
        text: '多',
        pinyin: 'duō',
        line: '请说 多',
        speech: '请说 多。',
        accept: ['夺', '躲', '朵'],
      },
      {
        kind: 'word',
        text: '许多',
        pinyin: 'xǔ duō',
        line: '请说 许多',
        speech: '请说 许多。',
        accept: ['许夺'],
      },
      {
        kind: 'sentence',
        text: '许多好朋友。',
        pinyin: 'xǔ duō hǎo péng yǒu',
        line: '请说 许多好朋友',
        speech: '请说 许多好朋友。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「多」！会读「许多」',
    speech: '太棒了！你已经认识多少的“多”字，还会读许多啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
