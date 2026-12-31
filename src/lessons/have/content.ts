import type { LessonContent } from '@/content/types'

export const haveContent = {
  id: 'have',
  char: '有',
  pinyin: 'yǒu',
  map: {
    line: '看看宝箱里有什么，认识「有」字吧！',
    lockedLine: '这一关还没开放，先认识「有」字吧！',
    ariaLabel: '宝箱里有什么，认识有字',
  },
  // 玩：宝箱藏宝贝——点一点旁边的小宝贝，把它们放进宝箱，看看宝箱里有什么
  play: {
    line: '把小宝贝放进宝箱',
    speech: '小宝贝们藏在宝箱旁边，点一点把它们放进宝箱，看看宝箱里有什么！',
    goal: 3,
    doneSpeech: '宝箱里有宝贝啦！这就是有的有。',
  },
  // 认：先看一遍「有」的笔顺，再把「我有一双小手」拆开的字拖回原位
  learn: {
    line: '看一遍「有」怎么写',
    speech: '有，有的有。上面是一横一撇，下面是月字底，里面两横。',
    sentence: '我有一双小手',
    doneSpeech: '我有一双小手！拼好啦！',
    words: [{ text: '没有' }, { text: '有趣' }],
    shape: {
      groups: [[0, 1], [2, 3, 4, 5]],
      tip: '横撇头 + 月字底 = 有',
      parts: [
        { text: '𠂇', name: '横撇头', radical: true },
        { text: '月', name: '月字底' },
      ],
    },
  },
  // 练：有主题三题——听音找字、看宝箱找字、看字形找字（横撇头 + 月字底）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：有的「有」',
        speech: '听一听，哪个字读有的有？请找出「有」字。',
        distractors: ['手', '看', '听', '找'],
      },
      {
        kind: 'picture',
        line: '看图找字：宝箱里有宝贝',
        speech: '宝箱里有好多小宝贝，说的是哪个字？请找出「有」字。',
        distractors: ['无', '来', '去', '走'],
      },
      {
        kind: 'shape',
        line: '看字形找字：横撇头加月字底',
        speech: '看字形：上面横撇头，下面月字底，里面两横。哪个是「有」字？',
        distractors: ['右', '月', '石', '布'],
      },
    ],
  },
  // 写：按笔顺描「有」六笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住有的有：先写一横，再写一撇，下面写竖，再写横折钩，里面两横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「有」写出来了',
    strokeNames: ['横', '撇', '竖', '横折钩', '横', '横'],
  },
  // 说：有 → 没有 → 我有一双小手
  speak: {
    speech: '请说 有。',
    levels: [
      {
        kind: 'char',
        text: '有',
        pinyin: 'yǒu',
        line: '请说 有',
        speech: '请说 有。',
        accept: ['友', '又', '由'],
      },
      {
        kind: 'word',
        text: '没有',
        pinyin: 'méi yǒu',
        line: '请说 没有',
        speech: '请说 没有。',
        accept: ['眉有'],
      },
      {
        kind: 'sentence',
        text: '我有一双小手。',
        pinyin: 'wǒ yǒu yī shuāng xiǎo shǒu',
        line: '请说 我有一双小手',
        speech: '请说 我有一双小手。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「有」！',
    speech: '太棒了！你已经认识了有，还会说没有啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
