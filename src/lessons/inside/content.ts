import type { LessonContent } from '@/content/types'

export const insideContent = {
  id: 'inside',
  char: '里',
  pinyin: 'lǐ',
  map: {
    line: '打开小盒子，认识「里」字吧！',
    lockedLine: '这一关还没开放，先认识「里」字吧！',
    ariaLabel: '打开小盒子，认识里字',
  },
  // 玩：把散落在外的小东西点进盒子里面，每放一样听一遍「里」
  play: {
    line: '把小东西放进盒子「里」',
    speech: '小盒子打开啦！点一点旁边的小东西，把它放进盒子里面，跟着读一遍“里”。',
    goal: 3,
    doneSpeech: '三样东西都放进盒子里啦！这就是里面的“里”。',
  },
  // 认：先看一遍「里」的笔顺，再把「屋里有只小猫」拆开的字拖回原位
  learn: {
    line: '看一遍「里」怎么写',
    speech: '里，里面的里。上面是田，下面是土。',
    sentence: '屋里有只小猫',
    doneSpeech: '屋里有只小猫！拼好啦！',
    words: [{ text: '里面' }, { text: '山里' }],
    shape: {
      groups: [[0, 1, 2, 3], [4, 5, 6]],
      tip: '田 + 土 = 里',
      parts: [
        { text: '田', name: '田' },
        { text: '土', name: '土' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：里面的「里」',
        speech: '听一听：里面的“里”字。请把它找出来。',
        // 近音干扰：听辨读音之后还要看字形，才找得到田加土的“里”
        distractors: ['李', '理', '狸', '果'],
      },
      {
        kind: 'picture',
        line: '看图找字：盒子里面',
        speech: '这是盒子里面藏着的小东西。请找出里面的“里”字。',
        // 不用“盒”“面”等盒子词语里的字做干扰项，避免图片语义把孩子带到错误答案
        distractors: ['日', '月', '石', '山'],
      },
      {
        kind: 'shape',
        line: '看字形找字：田 + 土',
        speech: '看字形：上面是“田”，下面是“土”。哪个是里面的“里”字？',
        distractors: ['田', '土', '果', '早'],
      },
    ],
  },
  // 写：按笔顺描红，感受上「田」下「土」的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住里面的“里”：上面是田，下面是土。按住红点，跟着笔顺写一写吧。',
    doneLine: '「里」写出来了',
    strokeNames: ['竖', '横折', '横', '横', '竖', '横', '横'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 里。',
    levels: [
      {
        kind: 'char',
        text: '里',
        pinyin: 'lǐ',
        line: '请说 里',
        speech: '请说 里。',
        accept: ['李', '理', '礼', '狸'],
      },
      {
        kind: 'word',
        text: '里面',
        pinyin: 'lǐ miàn',
        line: '请说 里面',
        speech: '请说 里面。',
        accept: ['李面'],
      },
      {
        kind: 'sentence',
        text: '屋里有只小猫。',
        pinyin: 'wū lǐ yǒu zhī xiǎo māo',
        line: '请说 屋里有只小猫',
        speech: '请说 屋里有只小猫。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「里」！会读「里面」',
    speech: '太棒了！你已经认识了里面的“里”字，还会读里面啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
