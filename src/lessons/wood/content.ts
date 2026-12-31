import type { LessonContent } from '@/content/types'

export const woodContent = {
  id: 'wood',
  char: '木',
  pinyin: 'mù',
  map: {
    line: '认识大树，认识「木」字吧！',
    lockedLine: '这一关还没开放，先认识「木」字吧！',
    ariaLabel: '大树树木，认识木字',
  },
  // 玩：小树苗长叶子——点一点周围的小芽，给小树长出枝叶，长成大树
  play: {
    line: '点一点小芽，让小树长大',
    speech: '山坡上有一棵小树苗，等着长大。点一点周围的小芽，给它长出叶子吧！',
    goal: 3,
    doneSpeech: '小树长成大树啦！这就是树木的木。',
  },
  // 认：先看一遍「木」的笔顺，再把「木头做小船」拆开的字拖回原位
  learn: {
    line: '看一遍「木」怎么写',
    speech: '木，树木的木。先写一横，再写一竖，然后左边撇、右边捺。',
    sentence: '木头做小船',
    doneSpeech: '木头做小船！拼好啦！',
    words: [{ text: '木头' }, { text: '树木' }],
    shape: {
      groups: [[0, 1], [2, 3]],
      tip: '一横一竖站中间，撇捺左右分开',
      parts: [
        { text: '十', name: '一横一竖' },
        { text: '八', name: '撇和捺' },
      ],
    },
  },
  // 练：木主题三题——听树叶沙沙声、看大树、看字形（横竖 + 撇捺）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听树叶声：找出「木」',
        speech: '听，风吹树叶的沙沙声。请找出「木」字。',
        distractors: ['本', '禾', '米', '未'],
      },
      {
        kind: 'picture',
        line: '看图找字：大树木头',
        speech: '大树是木头长出来的。请找出「木」字。',
        distractors: ['树', '林', '水', '火'],
      },
      {
        kind: 'shape',
        line: '看字形找字：横竖加撇捺',
        speech: '看字形：一横一竖，两边撇捺。哪个是「木」字？',
        distractors: ['本', '禾', '未', '米'],
      },
    ],
  },
  // 写：按笔顺描「木」四笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住树木的“木”：先写一横，再写一竖，左边撇、右边捺。按住红点，跟着笔顺写一写吧。',
    doneLine: '「木」写出来了',
    strokeNames: ['横', '竖', '撇', '捺'],
  },
  // 说：木 → 木头 → 木头做小船
  speak: {
    speech: '请说 木。',
    levels: [
      {
        kind: 'char',
        text: '木',
        pinyin: 'mù',
        line: '请说 木',
        speech: '请说 木。',
        accept: ['目', '幕', '牧'],
      },
      {
        kind: 'word',
        text: '木头',
        pinyin: 'mù tou',
        line: '请说 木头',
        speech: '请说 木头。',
        accept: ['目头'],
      },
      {
        kind: 'sentence',
        text: '木头做小船。',
        pinyin: 'mù tou zuò xiǎo chuán',
        line: '请说 木头做小船',
        speech: '请说 木头做小船。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「木」！',
    speech: '太棒了！你已经认识了木！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
