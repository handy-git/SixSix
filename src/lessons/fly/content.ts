import type { LessonContent } from '@/content/types'

export const flyContent = {
  id: 'fly',
  char: '飞',
  pinyin: 'fēi',
  map: {
    line: '看小鸟飞，认识「飞」字吧！',
    lockedLine: '这一关还没开放，先认识「飞」字吧！',
    ariaLabel: '看小鸟飞，认识飞字',
  },
  // 玩：林间小鸟——点一点停在枝头的小鸟，扇扇翅膀飞向远方，跟着读一遍「飞」
  play: {
    line: '点一点，小鸟飞起来',
    speech: '树林里停着几只小鸟呢！点一点小鸟，让它扇扇翅膀飞向远方，跟着读一遍“飞”。',
    goal: 3,
    doneSpeech: '小鸟都飞起来啦！这就是飞翔的“飞”。',
  },
  // 认：先看一遍「飞」的笔顺，再把「小鸟飞上天」拆开的字拖回原位
  learn: {
    line: '看一遍「飞」怎么写',
    speech: '飞，飞翔的飞。先写横斜钩，再写一撇，最后写一点，就像一只展翅的小鸟。',
    sentence: '小鸟飞上天',
    doneSpeech: '小鸟飞上天！拼好啦！',
    words: [{ text: '飞鸟' }, { text: '飞翔' }],
    shape: {
      groups: [[0], [1], [2]],
      tip: '横斜钩像鸟身，撇和点像张开的翅膀',
      parts: [{ text: '飞', name: '展翅的小鸟' }],
    },
  },
  // 练：听音找字 → 看展翅小鸟找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：飞翔的「飞」',
        speech: '听一听：飞翔的“飞”字。请把它找出来。',
        distractors: ['鸟', '风', '云', '马'],
      },
      {
        kind: 'picture',
        line: '看图找字：展翅飞翔的小鸟',
        speech: '这是一只展翅飞翔的小鸟。请找出“飞”字。',
        distractors: ['鸟', '燕', '虫', '云'],
      },
      {
        kind: 'shape',
        line: '看字形找字：展翅的小鸟',
        speech: '看字形：横斜钩带着一撇一点，像一只展翅的小鸟。哪个是“飞”字？',
        distractors: ['鸟', '风', '丸', '戈'],
      },
    ],
  },
  // 写：三笔描红，先横斜钩，再一撇，最后一点
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住飞翔的“飞”：先写横斜钩，再写一撇，最后写一点。按住红点，跟着笔顺写一写吧。',
    doneLine: '「飞」写出来了',
    strokeNames: ['横斜钩', '撇', '点'],
  },
  // 说：飞 → 飞鸟 → 小鸟飞上天
  speak: {
    speech: '请说 飞。',
    levels: [
      {
        kind: 'char',
        text: '飞',
        pinyin: 'fēi',
        line: '请说 飞',
        speech: '请说 飞。',
        accept: ['非'],
      },
      {
        kind: 'word',
        text: '飞鸟',
        pinyin: 'fēi niǎo',
        line: '请说 飞鸟',
        speech: '请说 飞鸟。',
      },
      {
        kind: 'sentence',
        text: '小鸟飞上天',
        pinyin: 'xiǎo niǎo fēi shàng tiān',
        line: '请说 小鸟飞上天',
        speech: '请说 小鸟飞上天。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「飞」！会读「飞鸟」',
    speech: '太棒了！你已经认识飞翔的“飞”字，还会读飞鸟啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
