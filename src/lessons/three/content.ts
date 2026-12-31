import type { LessonContent } from '@/content/types'

export const threeContent = {
  id: 'three',
  char: '三',
  pinyin: 'sān',
  map: {
    line: '数三只小鸟，认识「三」字吧！',
    lockedLine: '这一关还没开放，先认识「三」字吧！',
    ariaLabel: '数三只小鸟，认识三字',
  },
  // 玩：三只小鸟停在脚边，点一点，让它们依次飞到树枝上排队站好
  play: {
    line: '帮三只小鸟排好队',
    speech: '天上飞来三只小鸟！点一点，让它们飞到树枝上排队站好。',
    goal: 3,
    doneSpeech: '三只小鸟都站好啦！一二三四的三，就是这个三。',
  },
  // 认：看一遍「三」的笔顺，再把「三只小鸟飞」拆开的字拖回原位
  learn: {
    line: '看一遍「三」怎么写',
    speech: '三，一二三四的三。三横排整齐，上面短，中间稍短，下面最长。',
    sentence: '三只小鸟飞',
    doneSpeech: '三只小鸟飞！拼好啦！',
    words: [{ text: '三个' }, { text: '三天' }],
    shape: {
      groups: [[0], [1], [2]],
      tip: '三横排整齐，上短下长',
      parts: [{ text: '三', name: '三横' }],
    },
  },
  // 练：听音找字 → 看三只小鸟找字 → 看三横字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：一二三四的「三」',
        speech: '听一听：一二三四的“三”字。请把它找出来。',
        distractors: ['二', '王', '土', '川'],
      },
      {
        kind: 'picture',
        line: '看图找字：三只小鸟',
        speech: '树枝上站着三只小鸟。请找出“三”字。',
        distractors: ['一', '二', '十', '大'],
      },
      {
        kind: 'shape',
        line: '看字形找字：三横排整齐',
        speech: '看字形：三横排整齐，上面短，下面最长。哪个是“三”字？',
        distractors: ['王', '二', '土', '川'],
      },
    ],
  },
  // 写：三笔描红，三横从上到下，最后一横最长
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住一二三四的“三”：先写上面短横，再写中间横，最后写下面最长的横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「三」写出来了',
    strokeNames: ['横', '横', '横'],
  },
  // 说：三 → 三个 → 三只小鸟飞
  speak: {
    speech: '请说 三。',
    levels: [
      {
        kind: 'char',
        text: '三',
        pinyin: 'sān',
        line: '请说 三',
        speech: '请说 三。',
        accept: ['山', '衫', '珊'],
      },
      {
        kind: 'word',
        text: '三个',
        pinyin: 'sān gè',
        line: '请说 三个',
        speech: '请说 三个。',
        accept: ['山个'],
      },
      {
        kind: 'sentence',
        text: '三只小鸟飞',
        pinyin: 'sān zhī xiǎo niǎo fēi',
        line: '请说 三只小鸟飞',
        speech: '请说 三只小鸟飞。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「三」！会读「三个」',
    speech: '太棒了！你已经认识一二三四的“三”字，还会读三个啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
