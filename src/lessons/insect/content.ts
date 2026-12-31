import type { LessonContent } from '@/content/types'

export const insectContent = {
  id: 'insect',
  char: '虫',
  pinyin: 'chóng',
  map: {
    line: '看看小虫子，认识「虫」字吧！',
    lockedLine: '这一关还没开放，先认识「虫」字吧！',
    ariaLabel: '看看小虫子，认识虫字',
  },
  // 玩：草地寻宝——点一躲在叶子下面的小虫子，它就探出头爬一爬，跟着读一遍「虫」
  play: {
    line: '点一点，找出小虫子',
    speech: '草地上藏着三只小虫子呢！点一点小叶子，把小虫子找出来，跟着读一遍“虫”。',
    goal: 3,
    doneSpeech: '三只小虫子都出来啦！这就是小虫子的“虫”。',
  },
  // 认：先看一遍「虫」的笔顺，再把「小虫爬呀爬」拆开的字拖回原位
  learn: {
    line: '看一遍「虫」怎么写',
    speech: '虫，小虫子的虫。先写中间一竖，再写横折，然后一横，接着一竖，再一提，最后上面一点。',
    sentence: '小虫爬呀爬',
    doneSpeech: '小虫爬呀爬！拼好啦！',
    words: [{ text: '小虫' }, { text: '虫子' }],
    shape: {
      groups: [[0, 1, 2], [3, 4, 5]],
      tip: '一条竖虫子，头上一点小触角',
      parts: [{ text: '虫', name: '小虫子' }],
    },
    meaning: '会爬会飞的小虫子',
  },
  // 练：听音找字 → 看草地上的小虫子找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：小虫子的「虫」',
        speech: '听一听：小虫子的“虫”字。请把它找出来。',
        distractors: ['中', '口', '云', '马'],
      },
      {
        kind: 'picture',
        line: '看图找字：草地上的小虫子',
        speech: '这是草地上慢慢爬的小虫子。请找出“虫”字。',
        distractors: ['鸟', '鱼', '花', '叶'],
      },
      {
        kind: 'shape',
        line: '看字形找字：一条竖虫子',
        speech: '看字形：一条竖虫子，头上一点小触角。哪个是“虫”字？',
        distractors: ['中', '申', '电', '巾'],
      },
    ],
  },
  // 写：六笔描红，先中竖，再横折，然后一横，接着一竖，再一提，最后上面一点
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住小虫子的“虫”：先写中间一竖，再写横折，然后一横，接着一竖，再一提，最后上面一点。按住红点，跟着笔顺写一写吧。',
    doneLine: '「虫」写出来了',
    strokeNames: ['竖', '横折', '横', '竖', '提', '点'],
  },
  // 说：虫 → 虫子 → 小虫爬呀爬
  speak: {
    speech: '请说 虫。',
    levels: [
      {
        kind: 'char',
        text: '虫',
        pinyin: 'chóng',
        line: '请说 虫',
        speech: '请说 虫。',
        accept: ['中'],
      },
      {
        kind: 'word',
        text: '虫子',
        pinyin: 'chóng zi',
        line: '请说 虫子',
        speech: '请说 虫子。',
      },
      {
        kind: 'sentence',
        text: '小虫爬呀爬',
        pinyin: 'xiǎo chóng pá ya pá',
        line: '请说 小虫爬呀爬',
        speech: '请说 小虫爬呀爬。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「虫」！会读「虫子」',
    speech: '太棒了！你已经认识小虫子的“虫”字，还会读虫子啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
