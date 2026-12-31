import type { LessonContent } from '@/content/types'

export const sitContent = {
  id: 'sit',
  char: '坐',
  pinyin: 'zuò',
  map: {
    line: '请小动物坐一坐，认识「坐」字吧！',
    lockedLine: '这一关还没开放，先认识「坐」字吧！',
    ariaLabel: '请小动物坐一坐，认识坐字',
  },
  // 玩：把散在旁边的小动物点一点，请到小凳子上坐好
  play: {
    line: '把小动物请到小凳子上坐',
    speech: '小凳子摆好啦！点一点旁边的小动物，让它坐到凳子上，跟着读一遍“坐”。',
    goal: 3,
    doneSpeech: '小动物都坐下啦！这就是坐下的“坐”。',
  },
  // 认：先看一遍「坐」的笔顺，再把「小猫坐下了」拆开的字拖回原位
  learn: {
    line: '看一遍「坐」怎么写',
    speech: '坐，坐下的坐。上面两个小人，下面是土。',
    sentence: '小猫坐下了',
    doneSpeech: '小猫坐下了！拼好啦！',
    words: [{ text: '坐下' }, { text: '请坐' }],
    shape: {
      groups: [[0, 1], [2, 3], [4, 5, 6]],
      tip: '两个人 + 土 = 坐',
      parts: [
        { text: '人', name: '人' },
        { text: '人', name: '人' },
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
        line: '听音找字：坐下的「坐」',
        speech: '听一听：坐下的“坐”字。请把它找出来。',
        // 近音干扰：座、作都读 zuò，听辨读音后还要看字形
        distractors: ['座', '作', '土', '人'],
      },
      {
        kind: 'picture',
        line: '看图找字：小动物坐在凳子上',
        speech: '这是坐在小凳子上的小动物。请找出坐下的“坐”字。',
        distractors: ['日', '月', '木', '本'],
      },
      {
        kind: 'shape',
        line: '看字形找字：两个人 + 土',
        speech: '看字形：上面是两个小人，下面是土。哪个是坐下的“坐”字？',
        distractors: ['土', '人', '座', '丛'],
      },
    ],
  },
  // 写：按笔顺描红，感受上两个小人、下为土的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住坐下的“坐”：上面两个小人，下面是土。按住红点，跟着笔顺写一写吧。',
    doneLine: '「坐」写出来了',
    strokeNames: ['撇', '点', '撇', '点', '横', '竖', '横'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 坐。',
    levels: [
      {
        kind: 'char',
        text: '坐',
        pinyin: 'zuò',
        line: '请说 坐',
        speech: '请说 坐。',
        accept: ['座', '作'],
      },
      {
        kind: 'word',
        text: '坐下',
        pinyin: 'zuò xià',
        line: '请说 坐下',
        speech: '请说 坐下。',
        accept: ['座下'],
      },
      {
        kind: 'sentence',
        text: '小猫坐下了。',
        pinyin: 'xiǎo māo zuò xià le',
        line: '请说 小猫坐下了',
        speech: '请说 小猫坐下了。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「坐」！会说「坐下」',
    speech: '太棒了！你已经认识了坐下的“坐”字，还会说坐下啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
