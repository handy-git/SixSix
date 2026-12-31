import type { LessonContent } from '@/content/types'

export const melonContent = {
  id: 'melon',
  char: '瓜',
  pinyin: 'guā',
  map: {
    line: '看看西瓜，认识「瓜」字吧！',
    lockedLine: '这一关还没开放，先认识「瓜」字吧！',
    ariaLabel: '看看西瓜，认识瓜字',
  },
  // 玩：瓜藤上挂着三个小西瓜，点一点它们，让小瓜慢慢长大
  play: {
    line: '点一点，小瓜长大',
    speech: '瓜藤上挂着三个小西瓜，点一点小瓜，让它们慢慢长大吧，跟着读一遍“瓜”。',
    goal: 3,
    doneSpeech: '小西瓜长大啦！这就是西瓜的“瓜”。',
  },
  // 认：先看一遍「瓜」的笔顺，再把「西瓜大又甜」拆开的字拖回原位
  learn: {
    line: '看一遍「瓜」怎么写',
    speech: '瓜，西瓜的瓜。先写左边一撇，再写第二撇，接着写竖提，然后写一点，最后写一捺，一个圆圆的大西瓜。',
    sentence: '西瓜大又甜',
    doneSpeech: '西瓜大又甜！拼好啦！',
    words: [{ text: '西瓜' }, { text: '甜瓜' }],
    shape: {
      groups: [[0], [1, 2], [3, 4]],
      tip: '瓜藤上结着圆滚滚的大西瓜',
      parts: [{ text: '瓜', name: '圆滚滚的大西瓜' }],
    },
  },
  // 练：听音找字 → 看圆滚滚的西瓜找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：西瓜的「瓜」',
        speech: '听一听：西瓜的“瓜”字。请把它找出来。',
        distractors: ['手', '大', '人', '口'],
      },
      {
        kind: 'picture',
        line: '看图找字：甜甜的西瓜',
        speech: '这是一个圆滚滚的大西瓜。请找出“瓜”字。',
        distractors: ['苹', '日', '月', '田'],
      },
      {
        kind: 'shape',
        line: '看字形找字：两片瓜叶圆滚滚',
        speech: '看字形：外面两片瓜叶，里面圆圆的瓜身。哪个是“瓜”字？',
        distractors: ['手', '大', '人', '子'],
      },
    ],
  },
  // 写：五笔描红，先撇，再撇，接着竖提，然后点，最后捺
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住西瓜的“瓜”：先写左边一撇，再写第二撇，接着写竖提，然后写一点，最后写一捺。按住红点，跟着笔顺写一写吧。',
    doneLine: '「瓜」写出来了',
    strokeNames: ['撇', '撇', '竖提', '点', '捺'],
  },
  // 说：瓜 → 西瓜 → 西瓜大又甜
  speak: {
    speech: '请说 瓜。',
    levels: [
      {
        kind: 'char',
        text: '瓜',
        pinyin: 'guā',
        line: '请说 瓜',
        speech: '请说 瓜。',
        accept: ['花', '挂'],
      },
      {
        kind: 'word',
        text: '西瓜',
        pinyin: 'xī guā',
        line: '请说 西瓜',
        speech: '请说 西瓜。',
      },
      {
        kind: 'sentence',
        text: '西瓜大又甜',
        pinyin: 'xī guā dà yòu tián',
        line: '请说 西瓜大又甜',
        speech: '请说 西瓜大又甜。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「瓜」！会读「西瓜」',
    speech: '太棒了！你已经认识西瓜的“瓜”字，还会读西瓜啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
