import type { LessonContent } from '@/content/types'

export const fiveContent = {
  id: 'five',
  char: '五',
  pinyin: 'wǔ',
  map: {
    line: '数五只小蝴蝶，认识「五」字吧！',
    lockedLine: '这一关还没开放，先认识「五」字吧！',
    ariaLabel: '数五只小蝴蝶，认识五字',
  },
  // 玩：五只小蝴蝶歇在草地上，点一点，让它们飞到花朵上排队歇好
  play: {
    line: '帮五只小蝴蝶找花朵',
    speech: '草地上飞来五只小蝴蝶！点一点，让它们飞到花朵上歇一歇。',
    goal: 5,
    doneSpeech: '五只小蝴蝶都歇在花朵上啦！一二三四五的五，就是这个五。',
  },
  // 认：看一遍「五」的笔顺，再把「五只蝴蝶飞」拆开的字拖回原位
  learn: {
    line: '看一遍「五」怎么写',
    speech: '五，一二三四五的五。笔顺是：横、竖、横折、横，中间一竖竖下来。',
    sentence: '五只蝴蝶飞',
    doneSpeech: '五只蝴蝶飞！拼好啦！',
    words: [{ text: '五个' }, { text: '五天' }],
    shape: {
      groups: [[0, 1, 2], [3]],
      tip: '横折包着一竖，上下各有一横',
      parts: [{ text: '五', name: '独体字' }],
    },
  },
  // 练：听音找字 → 看五只蝴蝶找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：一二三四五的「五」',
        speech: '听一听：一二三四五的“五”字。请把它找出来。',
        distractors: ['四', '王', '土', '川'],
      },
      {
        kind: 'picture',
        line: '看图找字：五只小蝴蝶',
        speech: '草地上歇着五只小蝴蝶。请找出“五”字。',
        distractors: ['一', '三', '十', '大'],
      },
      {
        kind: 'shape',
        line: '看字形找字：横折包着一竖',
        speech: '看字形：横折包着一竖，上下各有一横。哪个是“五”字？',
        distractors: ['王', '四', '口', '日'],
      },
    ],
  },
  // 写：四笔描红，横、竖、横折、横
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住一二三四五的“五”：先写上面一横，再写中间竖，接着横折，最后写下面一横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「五」写出来了',
    strokeNames: ['横', '竖', '横折', '横'],
  },
  // 说：五 → 五个 → 五只蝴蝶飞
  speak: {
    speech: '请说 五。',
    levels: [
      {
        kind: 'char',
        text: '五',
        pinyin: 'wǔ',
        line: '请说 五',
        speech: '请说 五。',
        accept: ['舞', '武'],
      },
      {
        kind: 'word',
        text: '五个',
        pinyin: 'wǔ gè',
        line: '请说 五个',
        speech: '请说 五个。',
        accept: ['舞个'],
      },
      {
        kind: 'sentence',
        text: '五只蝴蝶飞',
        pinyin: 'wǔ zhī hú dié fēi',
        line: '请说 五只蝴蝶飞',
        speech: '请说 五只蝴蝶飞。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「五」！会读「五个」',
    speech: '太棒了！你已经认识一二三四五的“五”字，还会读五个啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
