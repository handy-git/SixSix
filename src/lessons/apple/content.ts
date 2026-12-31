import type { LessonContent } from '@/content/types'

export const appleContent = {
  id: 'apple',
  char: '苹',
  pinyin: 'píng',
  map: {
    line: '采集苹果，认识“苹”字吧！',
    lockedLine: '这一关还没开放，先认识「苹」字吧！',
    ariaLabel: '采集苹果，认识苹字',
  },
  // 玩：摘苹果，每摘一个听一遍「苹」，反复磨耳朵
  play: {
    line: '摘苹果，认识「苹」',
    speech: '摘苹果啦！每摘一个，就跟着读一遍苹果的「苹」。',
    goal: 3,
    doneSpeech: '三个苹果都摘到啦！它们都是苹果的苹。',
  },
  // 认：先看一遍「苹」的笔顺，再把「苹果真好吃」拆开的字拖回原位
  learn: {
    line: '看一遍「苹」怎么写',
    speech: '苹，苹果的苹。上面是草字头，下面是平。',
    sentence: '苹果真好吃',
    doneSpeech: '苹果真好吃！拼好啦！',
    words: [{ text: '苹果' }],
    shape: {
      groups: [[0, 1, 2], [3, 4, 5, 6, 7]],
      tip: '草字头 + 平 = 苹',
      parts: [
        { text: '艹', name: '草字头', radical: true },
        { text: '平', name: '平' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：苹果的「苹」',
        speech: '听一听：苹果的“苹”字。请把它找出来。',
        // 近音字干扰：听辨读音之后还要看字形，才找得到草字头的“苹”
        distractors: ['平', '评', '萍', '瓶'],
      },
      {
        kind: 'picture',
        line: '看图找字：苹果的「苹」',
        speech: '这是苹果。请找出苹果的“苹”字。',
        // 不用“果”等苹果词语里的字做干扰项，避免图片语义把孩子带到错误答案
        distractors: ['日', '月', '石'],
      },
      {
        kind: 'shape',
        line: '看字形找字：艹 + 平',
        speech: '看字形：上面是草字头“艹”，下面是“平”。哪个是苹果的“苹”字？',
        distractors: ['平', '花', '草'],
      },
    ],
  },
  // 写：按笔顺描红，感受上「艹」下「平」的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住苹果的“苹”：上面是草字头，下面是平。按住红点，跟着笔顺写一写吧。',
    doneLine: '「苹」写出来了',
    strokeNames: ['横', '竖', '竖', '横', '点', '撇', '横', '竖'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 苹。',
    levels: [
      {
        kind: 'char',
        text: '苹',
        pinyin: 'píng',
        line: '请说 苹',
        speech: '请说 苹。',
        accept: ['平', '评', '凭', '瓶', '萍'],
      },
      {
        kind: 'word',
        text: '苹果',
        pinyin: 'píng guǒ',
        line: '请说 苹果',
        speech: '请说 苹果。',
        accept: ['平果', '瓶果'],
      },
      {
        kind: 'sentence',
        text: '苹果红红的，甜甜的。',
        pinyin: 'píng guǒ hóng hóng de, tián tián de',
        line: '请说 苹果红红的，甜甜的',
        speech: '请说 苹果红红的，甜甜的。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「苹」！会读「苹果」',
    speech: '太棒了！你已经认识了苹果的“苹”字，还会读苹果啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
