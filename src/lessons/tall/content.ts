import type { LessonContent } from '@/content/types'

export const tallContent = {
  id: 'tall',
  char: '高',
  pinyin: 'gāo',
  map: {
    line: '盖起高高的大楼，认识「高」字吧！',
    lockedLine: '这一关还没开放，先认识「高」字吧！',
    ariaLabel: '盖高楼，认识高字',
  },
  // 玩：草地上散落着三块积木，点一点把积木堆到大楼上，把大楼盖得高高的
  play: {
    line: '点积木，把大楼盖高',
    speech: '草地上散落着小积木啦！点一点积木，一层一层堆到大楼上，把大楼盖得高高的，跟着读一遍「高」。',
    goal: 3,
    doneSpeech: '大楼盖得好高呀！这就是高高的「高」字。',
  },
  // 认：先看一遍「高」的笔顺，再把「大楼真高」拆开的字拖回原位
  learn: {
    line: '看一遍「高」怎么写',
    speech: '高，高高的高。点横在最上面，中间一个小口，下面口字框裹着一横，最后封口写横。',
    sentence: '大楼真高',
    doneSpeech: '大楼真高！拼好啦！',
    words: [{ text: '高楼' }, { text: '高大' }],
    shape: {
      groups: [[0, 1], [2, 3, 4], [5, 6, 7, 8, 9]],
      tip: '点横 + 小口 + 口框 = 高',
      parts: [
        { text: '点横', name: '点横' },
        { text: '小口', name: '中间口' },
        { text: '口框', name: '下口框' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：高高的「高」',
        speech: '听一听：高高的“高”字。请把它找出来。',
        // 近音干扰：听辨读音之后还要看字形，才找得到点横下藏小口的“高”
        distractors: ['告', '糕', '膏', '稿'],
      },
      {
        kind: 'picture',
        line: '看图找字：高高的大楼',
        speech: '这是一座盖得高高的大楼。请找出高高的“高”字。',
        distractors: ['楼', '房', '山', '木'],
      },
      {
        kind: 'shape',
        line: '看字形找字：点横下面藏小口',
        speech: '看字形：点横在上，中间一个小口。哪个是高高的“高”字？',
        distractors: ['京', '亮', '亭', '桌'],
      },
    ],
  },
  // 写：十笔描红，点横 → 小口 → 口框裹一横 → 封口
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住高高的“高”：先写上面的点和横，再写中间的竖和横折，中间一横；接着左边竖，右边横折钩，再写竖、横折，最后封口写一横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「高」写出来了',
    strokeNames: ['点', '横', '竖', '横折', '横', '竖', '横折钩', '竖', '横折', '横'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 高。',
    levels: [
      {
        kind: 'char',
        text: '高',
        pinyin: 'gāo',
        line: '请说 高',
        speech: '请说 高。',
        accept: ['告', '糕', '膏'],
      },
      {
        kind: 'word',
        text: '高楼',
        pinyin: 'gāo lóu',
        line: '请说 高楼',
        speech: '请说 高楼。',
        accept: ['告楼'],
      },
      {
        kind: 'sentence',
        text: '大楼真高',
        pinyin: 'dà lóu zhēn gāo',
        line: '请说 大楼真高',
        speech: '请说 大楼真高。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「高」！会读「高楼」',
    speech: '太棒了！你已经认识了高高的“高”字，还会读高楼啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
