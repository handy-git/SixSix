import type { LessonContent } from '@/content/types'

export const powerContent = {
  id: 'power',
  char: '力',
  pinyin: 'lì',
  map: {
    line: '用力拔大萝卜，认识「力」字吧！',
    lockedLine: '这一关还没开放，先认识「力」字吧！',
    ariaLabel: '用力拔萝卜，认识力字',
  },
  // 玩：小狐狸使劲拔大萝卜，点一下萝卜拔一次，萝卜一点点冒出来
  play: {
    line: '用力拔大萝卜',
    speech: '大萝卜长在地里，又大又结实！点一点萝卜，和小狐狸一起使劲拔出来，跟着读一遍“力”。',
    goal: 3,
    doneSpeech: '拔出来啦！这就是力气的“力”。',
  },
  // 认：看一遍「力」的笔顺，再把「大力拔萝卜」拆开的字拖回原位
  learn: {
    line: '看一遍「力」怎么写',
    speech: '力，力气的力。先写横折钩，再写一撇，胳膊一弯，力气就出来啦。',
    sentence: '大力拔萝卜',
    doneSpeech: '大力拔萝卜！拼好啦！',
    words: [{ text: '力气' }, { text: '用力' }],
    shape: {
      groups: [[0], [1]],
      tip: '横折钩弯一弯，一撇伸出去',
      parts: [{ text: '力', name: '横折钩加一撇' }],
    },
  },
  // 练：听音找字 → 看拔萝卜找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：力气的「力」',
        speech: '听一听：力气的“力”字。请把它找出来。',
        distractors: ['刀', '万', '九', '办'],
      },
      {
        kind: 'picture',
        line: '看图找字：拔萝卜用大力气',
        speech: '拔萝卜要用上大力气呀。请找出“力”字。',
        distractors: ['山', '水', '日', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：横折钩加一撇',
        speech: '看字形：先横折钩，再一撇。哪个是“力”字？',
        distractors: ['刀', '万', '九', '办'],
      },
    ],
  },
  // 写：两笔描红，先横折钩，再撇
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住力气的“力”：先写横折钩，再写一撇。按住红点，跟着笔顺写一写吧。',
    doneLine: '「力」写出来了',
    strokeNames: ['横折钩', '撇'],
  },
  // 说：力 → 力气 → 大力拔萝卜
  speak: {
    speech: '请说 力。',
    levels: [
      {
        kind: 'char',
        text: '力',
        pinyin: 'lì',
        line: '请说 力',
        speech: '请说 力。',
        accept: ['立', '丽', '利'],
      },
      {
        kind: 'word',
        text: '力气',
        pinyin: 'lì qi',
        line: '请说 力气',
        speech: '请说 力气。',
      },
      {
        kind: 'sentence',
        text: '大力拔萝卜',
        pinyin: 'dà lì bá luó bo',
        line: '请说 大力拔萝卜',
        speech: '请说 大力拔萝卜。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「力」！会读「力气」',
    speech: '太棒了！你已经认识力气的“力”字，还会读力气啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
