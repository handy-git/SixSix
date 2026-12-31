import type { LessonContent } from '@/content/types'

export const hitContent = {
  id: 'hit',
  char: '打',
  pinyin: 'dǎ',
  map: {
    line: '一起打球，认识「打」',
    lockedLine: '这一关还没开放，先认识「打」字吧！',
    ariaLabel: '一起打球，认识打字',
  },
  // 玩：把飞过来的三个皮球逐个打出去，每打一个听一遍「打」
  play: {
    line: '点一点，把皮球打飞',
    speech: '皮球飞过来啦！点一点皮球，用小球拍把它打出去，跟着读一遍“打”。',
    goal: 3,
    doneSpeech: '三个皮球都打出去啦！这就是打球的“打”。',
  },
  // 认：先看一遍「打」的笔顺，再把「我们一起打球」拆开的字拖回原位
  learn: {
    line: '看一遍「打」怎么写',
    speech: '打，打球的打。左边是提手旁，右边是丁。',
    sentence: '我们一起打球',
    doneSpeech: '我们一起打球！拼好啦！',
    words: [{ text: '打球' }, { text: '打开' }],
    shape: {
      groups: [[0, 1, 2], [3, 4]],
      tip: '扌 + 丁 = 打',
      parts: [
        { text: '扌', name: '提手旁', radical: true },
        { text: '丁', name: '丁' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：打球的「打」',
        speech: '听一听：打球的“打”字。请把它找出来。',
        // 近音近形干扰：都是提手旁，听辨读音后还要看右边的“丁”
        distractors: ['拍', '把', '找', '扑'],
      },
      {
        kind: 'picture',
        line: '看图找字：玩皮球',
        speech: '这是拍皮球玩游戏的样子。请找出打球的“打”字。',
        distractors: ['球', '手', '拍', '火'],
      },
      {
        kind: 'shape',
        line: '看字形找字：扌 + 丁',
        speech: '看字形：左边是提手旁，右边是“丁”。哪个是打球的“打”字？',
        distractors: ['丁', '手', '拍', '找'],
      },
    ],
  },
  // 写：按笔顺描红，感受左「扌」右「丁」的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住打球的“打”：左边是提手旁，横、竖钩、提，右边是丁。按住红点，跟着笔顺写一写吧。',
    doneLine: '「打」写出来了',
    strokeNames: ['横', '竖钩', '提', '横', '竖钩'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 打。',
    levels: [
      {
        kind: 'char',
        text: '打',
        pinyin: 'dǎ',
        line: '请说 打',
        speech: '请说 打。',
        accept: ['大', '搭', '答'],
      },
      {
        kind: 'word',
        text: '打球',
        pinyin: 'dǎ qiú',
        line: '请说 打球',
        speech: '请说 打球。',
        accept: ['打球'],
      },
      {
        kind: 'sentence',
        text: '我们一起打球。',
        pinyin: 'wǒ men yī qǐ dǎ qiú',
        line: '请说 我们一起打球',
        speech: '请说 我们一起打球。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「打」！会读「打球」',
    speech: '太棒了！你已经认识了打球的“打”字，还会读打球啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
