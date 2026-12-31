import type { LessonContent } from '@/content/types'

export const deContent = {
  id: 'de',
  char: '的',
  pinyin: 'de',
  map: {
    line: '认识「的」字，说说谁的什么吧！',
    lockedLine: '这一关还没开放，先认识「的」字吧！',
    ariaLabel: '认识的字',
  },
  // 玩：帮小动物找回自己的东西——点一点，把东西送到对应的小动物身边
  play: {
    line: '帮小动物找东西',
    speech: '草地上的小动物找不到自己的东西啦。点一点，把东西送到小动物身边吧！',
    goal: 3,
    doneSpeech: '都送到啦！胡萝卜是小兔的，小鱼是小猫的，这就是“的”字。',
  },
  // 认：先看一遍「的」的笔顺，再把「我的小书包」拆开的字拖回原位
  learn: {
    line: '看一遍「的」怎么写',
    speech: '的，我的“的”。左边是白字旁，右边是勺。',
    sentence: '我的小书包',
    doneSpeech: '我的小书包！拼好啦！',
    words: [{ text: '我的' }, { text: '好的' }],
    shape: {
      groups: [[0, 1, 2, 3, 4], [5, 6, 7]],
      tip: '白 + 勺 = 的',
      parts: [
        { text: '白', name: '白字旁', radical: true },
        { text: '勺', name: '勺' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：轻声 de',
        speech: '听一听，这是轻声 de。请把「的」字找出来。',
        // 近音字干扰：地、得都读 de，听读音还得看字形
        distractors: ['地', '得', '勺', '白'],
      },
      {
        kind: 'picture',
        line: '看图找字：我的小书包',
        speech: '这是我的小书包。请找出“的”字。',
        // 不用句中字做干扰项，避免图片语义把孩子带到错误答案
        distractors: ['日', '月', '木', '火'],
      },
      {
        kind: 'shape',
        line: '看字形找字：白 + 勺',
        speech: '看字形：左边是白，右边是勺。哪个是“的”字？',
        distractors: ['白', '勺', '约', '皆'],
      },
    ],
  },
  // 写：按笔顺描「的」八笔，感受左「白」右「勺」的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住我的“的”：左边是白，右边是勺。按住红点，跟着笔顺写一写吧。',
    doneLine: '「的」写出来了',
    strokeNames: ['撇', '竖', '横折', '横', '横', '撇', '横折钩', '点'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 的。',
    levels: [
      {
        kind: 'char',
        text: '的',
        pinyin: 'de',
        line: '请说 的',
        speech: '请说 的。',
        accept: ['地', '得'],
      },
      {
        kind: 'word',
        text: '我的',
        pinyin: 'wǒ de',
        line: '请说 我的',
        speech: '请说 我的。',
        accept: ['我地'],
      },
      {
        kind: 'sentence',
        text: '我的小书包。',
        pinyin: 'wǒ de xiǎo shū bāo',
        line: '请说 我的小书包',
        speech: '请说 我的小书包。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「的」！会说「我的」',
    speech: '太棒了！你已经认识了“的”字，还会说我的啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
