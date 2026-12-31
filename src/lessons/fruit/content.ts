import type { LessonContent } from '@/content/types'

export const fruitContent = {
  id: 'fruit',
  char: '果',
  pinyin: 'guǒ',
  map: {
    line: '走进果园，认识「果」字吧！',
    lockedLine: '这一关还没开放，先认识「果」字吧！',
    ariaLabel: '走进果园，认识果字',
  },
  // 玩：果园收果子，点一点把果子收进小篮子，每收一个听一遍「果」
  play: {
    line: '把果子收进小篮子',
    speech: '果园里的果子熟啦！点一点果子，把它们收进小篮子里，跟着读一遍水果的「果」。',
    goal: 3,
    doneSpeech: '三个果子都收进篮子啦！它们都是水果的果。',
  },
  // 认：先看一遍「果」的笔顺，再把「树上结满果子」拆开的字拖回原位
  learn: {
    line: '看一遍「果」怎么写',
    speech: '果，水果的果。上面是田，下面是木，果子长在木头上。',
    sentence: '树上结满果子',
    doneSpeech: '树上结满果子！拼好啦！',
    words: [{ text: '水果' }, { text: '果园' }],
    shape: {
      groups: [[0, 1, 2, 3], [4, 5, 6, 7]],
      tip: '田 + 木 = 果',
      parts: [
        { text: '田', name: '田' },
        { text: '木', name: '木', radical: true },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：水果的「果」',
        speech: '听一听：水果的“果”字。请把它找出来。',
        // 近音干扰：听辨读音之后还要看字形，才找得到田加木的“果”
        distractors: ['过', '国', '棵', '颗'],
      },
      {
        kind: 'picture',
        line: '看图找字：树上的果子',
        speech: '这是果子。请找出水果的“果”字。',
        // 不用“树”“子”等句子里的字做干扰项，避免图片语义把孩子带到错误答案
        distractors: ['日', '月', '石', '山'],
      },
      {
        kind: 'shape',
        line: '看字形找字：田 + 木',
        speech: '看字形：上面是“田”，下面是“木”。哪个是水果的“果”字？',
        distractors: ['田', '木', '里', '早'],
      },
    ],
  },
  // 写：按笔顺描红，感受上「田」下「木」的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住水果的“果”：上面是田，下面是木。按住红点，跟着笔顺写一写吧。',
    doneLine: '「果」写出来了',
    strokeNames: ['竖', '横折', '横', '横', '横', '竖', '撇', '捺'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 果。',
    levels: [
      {
        kind: 'char',
        text: '果',
        pinyin: 'guǒ',
        line: '请说 果',
        speech: '请说 果。',
        accept: ['过', '国', '裹', '棵'],
      },
      {
        kind: 'word',
        text: '水果',
        pinyin: 'shuǐ guǒ',
        line: '请说 水果',
        speech: '请说 水果。',
        accept: ['水过'],
      },
      {
        kind: 'sentence',
        text: '树上结满果子。',
        pinyin: 'shù shàng jié mǎn guǒ zi',
        line: '请说 树上结满果子',
        speech: '请说 树上结满果子。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「果」！会读「水果」',
    speech: '太棒了！你已经认识了水果的“果”字，还会读水果啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
