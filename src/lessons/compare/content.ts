import type { LessonContent } from '@/content/types'

export const compareContent = {
  id: 'compare',
  char: '比',
  pinyin: 'bǐ',
  map: {
    line: '比一比高矮，认识「比」字吧！',
    lockedLine: '这一关还没开放，先认识「比」字吧！',
    ariaLabel: '比一比高矮，认识比字',
  },
  // 玩：两只小兔子站在一起比高矮，点出长得更高的那只，反复磨耳朵
  play: {
    line: '谁长得更高？点一点',
    speech: '两只小兔子站在一起比一比。点一点长得更高的那只小兔子，跟着读一遍比较的“比”。',
    goal: 3,
    doneSpeech: '三组小兔子都比过啦！它们都是比较的“比”。',
  },
  // 认：先看一遍「比」的笔顺，再把「我们比一比」拆开的字拖回原位
  learn: {
    line: '看一遍「比」怎么写',
    speech: '比，比较的比。左边是横和竖提，右边是撇和竖弯钩，两个匕并排站在一起。',
    sentence: '我们比一比',
    doneSpeech: '我们比一比！拼好啦！',
    words: [{ text: '比较' }],
    shape: {
      groups: [[0, 1], [2, 3]],
      tip: '两个「匕」并排 = 比',
      parts: [
        { text: '匕', name: '匕' },
        { text: '匕', name: '匕' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：比较的「比」',
        speech: '听一听：比较的“比”字。请把它找出来。',
        // 近音字干扰：听辨读音之后还要看字形，才找得到并排两个匕的“比”
        distractors: ['笔', '北', '毕', '此'],
      },
      {
        kind: 'picture',
        line: '看图找字：比一比的「比」',
        speech: '两只小兔子在比高矮。请找出比较的“比”字。',
        distractors: ['日', '月', '木', '禾'],
      },
      {
        kind: 'shape',
        line: '看字形找字：两个匕并排',
        speech: '看字形：左边一个匕，右边一个匕，并排站在一起。哪个是比较的“比”字？',
        distractors: ['北', '从', '林', '双'],
      },
    ],
  },
  // 写：按笔顺描红，感受左右两个匕并排的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住比较的“比”：先写左边横和竖提，再写右边撇和竖弯钩，两个匕并排站。按住红点，跟着笔顺写一写吧。',
    doneLine: '「比」写出来了',
    strokeNames: ['横', '竖提', '撇', '竖弯钩'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 比。',
    levels: [
      {
        kind: 'char',
        text: '比',
        pinyin: 'bǐ',
        line: '请说 比',
        speech: '请说 比。',
        accept: ['笔', '北', '毕', '彼'],
      },
      {
        kind: 'word',
        text: '比较',
        pinyin: 'bǐ jiào',
        line: '请说 比较',
        speech: '请说 比较。',
        accept: ['笔较'],
      },
      {
        kind: 'sentence',
        text: '我们比一比。',
        pinyin: 'wǒ men bǐ yi bǐ',
        line: '请说 我们比一比',
        speech: '请说 我们比一比。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「比」！会说「比较」',
    speech: '太棒了！你已经认识了比较的“比”字，还会说比较啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
