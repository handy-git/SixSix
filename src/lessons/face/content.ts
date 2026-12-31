import type { LessonContent } from '@/content/types'

export const faceContent = {
  id: 'face',
  char: '面',
  pinyin: 'miàn',
  map: {
    line: '香香的小面包，认识「面」字吧！',
    lockedLine: '这一关还没开放，先认识「面」字吧！',
    ariaLabel: '香香的小面包，认识面字',
  },
  // 玩：把散在外面的小面团摆到烤盘上，烤成香香的面包，每摆一样听一遍「面」
  play: {
    line: '把小面团摆上烤盘',
    speech: '香香的面包要出炉啦！点一点散在外面的小面团，把它摆到烤盘上，跟着读一遍“面”。',
    goal: 3,
    doneSpeech: '三个小面团都烤成面包啦！这就是面包的“面”。',
  },
  // 认：先看一遍「面」的笔顺，再把「香香的面包」拆开的字拖回原位
  learn: {
    line: '看一遍「面」怎么写',
    speech: '面，面包的面。外面是一横一撇，里面是“而”，下面三横稳稳托住。',
    sentence: '香香的面包',
    doneSpeech: '香香的面包！拼好啦！',
    words: [{ text: '面包' }, { text: '面条' }],
    shape: {
      groups: [[0, 1], [2, 3, 4, 5, 6, 7, 8]],
      tip: '厂 + 而 = 面',
      parts: [
        { text: '厂', name: '厂' },
        { text: '而', name: '而' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：面包的「面」',
        speech: '听一听：面包的“面”字。请把它找出来。',
        // 近音干扰：听辨读音之后还要看字形，才找得到厂加而的“面”
        distractors: ['棉', '免', '眠', '而'],
      },
      {
        kind: 'picture',
        line: '看图找字：香香的面包',
        speech: '这是香香软软的小面包。请找出面包的“面”字。',
        // 不用“包”“粉”等食物词语里的字做干扰项，避免图片语义把孩子带到错误答案
        distractors: ['日', '月', '山', '石'],
      },
      {
        kind: 'shape',
        line: '看字形找字：厂 + 而',
        speech: '看字形：外面是“厂”，里面是“而”。哪个是面包的“面”字？',
        distractors: ['而', '厂', '白', '百'],
      },
    ],
  },
  // 写：按笔顺描红，感受外框「厂」加里面「而」的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住面包的“面”：先写一横，再写一撇；里面两竖两横，最后三横托住。按住红点，跟着笔顺写一写吧。',
    doneLine: '「面」写出来了',
    strokeNames: ['横', '撇', '竖', '横折', '竖', '竖', '横', '横', '横'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 面。',
    levels: [
      {
        kind: 'char',
        text: '面',
        pinyin: 'miàn',
        line: '请说 面',
        speech: '请说 面。',
        accept: ['棉', '免', '眠'],
      },
      {
        kind: 'word',
        text: '面包',
        pinyin: 'miàn bāo',
        line: '请说 面包',
        speech: '请说 面包。',
        accept: ['棉包'],
      },
      {
        kind: 'sentence',
        text: '宝宝爱吃面包。',
        pinyin: 'bǎo bǎo ài chī miàn bāo',
        line: '请说 宝宝爱吃面包',
        speech: '请说 宝宝爱吃面包。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「面」！会读「面包」',
    speech: '太棒了！你已经认识了面包的“面”字，还会读面包啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
