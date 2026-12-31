import type { LessonContent } from '@/content/types'

export const knifeContent = {
  id: 'knife',
  char: '刀',
  pinyin: 'dāo',
  map: {
    line: '用小刀切水果，认识「刀」字吧！',
    lockedLine: '这一关还没开放，先认识「刀」字吧！',
    ariaLabel: '用小刀切水果，认识刀字',
  },
  // 玩：小厨师分水果，点一点水果，安全的小小刀把它切成两半
  play: {
    line: '小厨师切水果',
    speech: '小厨师来分水果啦！点一点水果，安全的小小刀就把它切成两半，跟着读一遍小刀的“刀”。',
    goal: 3,
    doneSpeech: '三块水果都切好啦！这就是小刀的“刀”。',
  },
  // 认：先看一遍「刀」的笔顺，再把「小刀切西瓜」拆开的字拖回原位
  learn: {
    line: '看一遍「刀」怎么写',
    speech: '刀，小刀的刀。先写横折钩，再写一撇，像一把小弯刀的样子。',
    sentence: '小刀切西瓜',
    doneSpeech: '小刀切西瓜！拼好啦！',
    words: [{ text: '小刀' }, { text: '水果刀' }],
    shape: {
      groups: [[0], [1]],
      tip: '横折钩 + 撇 = 刀',
      parts: [
        { text: '横折钩', name: '刀身', radical: true },
        { text: '撇', name: '刀刃' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：小刀的「刀」',
        speech: '听一听：小刀的“刀”字。请把它找出来。',
        // 音近：到；形近：力、刃、万
        distractors: ['力', '到', '刃', '万'],
      },
      {
        kind: 'picture',
        line: '看图找字：小水果刀',
        speech: '这是小水果刀。请找出小刀的“刀”字。',
        distractors: ['日', '月', '山', '火'],
      },
      {
        kind: 'shape',
        line: '看字形找字：横折钩 + 撇',
        speech: '看字形：横折钩加一撇，像一把小弯刀。哪个是小刀的“刀”字？',
        distractors: ['力', '刃', '万', '寸'],
      },
    ],
  },
  // 写：两笔描红，先横折钩，再撇
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住小刀的“刀”：先写横折钩，再写一撇。按住红点，跟着笔顺写一写吧。',
    doneLine: '「刀」写出来了',
    strokeNames: ['横折钩', '撇'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 刀。',
    levels: [
      {
        kind: 'char',
        text: '刀',
        pinyin: 'dāo',
        line: '请说 刀',
        speech: '请说 刀。',
        accept: ['到', '叨', '力'],
      },
      {
        kind: 'word',
        text: '小刀',
        pinyin: 'xiǎo dāo',
        line: '请说 小刀',
        speech: '请说 小刀。',
        accept: ['小到'],
      },
      {
        kind: 'sentence',
        text: '小刀切西瓜。',
        pinyin: 'xiǎo dāo qiē xī guā',
        line: '请说 小刀切西瓜',
        speech: '请说 小刀切西瓜。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「刀」！会读「小刀」',
    speech: '太棒了！你已经认识了小刀的“刀”字，还会读小刀啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
