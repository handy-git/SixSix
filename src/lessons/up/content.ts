import type { LessonContent } from '@/content/types'

export const upContent = {
  id: 'up',
  char: '上',
  pinyin: 'shàng',
  map: {
    line: '送小火箭飞上天，认识「上」字吧！',
    lockedLine: '这一关还没开放，先认识「上」字吧！',
    ariaLabel: '小火箭飞上天，认识上字',
  },
  // 玩：小火箭加燃料——点亮空中的小星星，火箭一步步往上飞，最后飞到天上
  play: {
    line: '点亮星星，送火箭上天',
    speech: '小火箭要飞上天啦！点亮空中的小星星，给火箭加上燃料，跟着读一遍“上”。',
    goal: 3,
    doneSpeech: '火箭飞上天啦！这就是上下的“上”。',
  },
  // 认：先看一遍「上」的笔顺，再把「火箭向上飞」拆开的字拖回原位
  learn: {
    line: '看一遍「上」怎么写',
    speech: '上，上面的上。先写一竖站中间，再写两横，短横在上，长横在下。',
    sentence: '火箭向上飞',
    doneSpeech: '火箭向上飞！拼好啦！',
    words: [{ text: '上面' }, { text: '上山' }],
    shape: {
      groups: [[0], [1], [2]],
      tip: '中间一竖，上下两横，上短下长',
      parts: [{ text: '上', name: '一竖两横' }],
    },
  },
  // 练：上主题三题——听读音找字、看火箭向上飞找字、看一竖两横找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：上下的「上」',
        speech: '听一听：上下的“上”字。请把它找出来。',
        distractors: ['下', '止', '土', '正'],
      },
      {
        kind: 'picture',
        line: '看图找字：火箭向上飞',
        speech: '火箭高高地飞到了上面。请找出“上”字。',
        distractors: ['山', '天', '日', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：一竖两横',
        speech: '看字形：中间一竖，上下两横。哪个是“上”字？',
        distractors: ['下', '土', '止', '三'],
      },
    ],
  },
  // 写：三笔描红，先中间竖，再上短横，最后下长横
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住上面的“上”：先写中间一竖，再写上面短横，最后写下面长横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「上」写出来了',
    strokeNames: ['竖', '横', '横'],
  },
  // 说：上 → 上面 → 火箭向上飞
  speak: {
    speech: '请说 上。',
    levels: [
      {
        kind: 'char',
        text: '上',
        pinyin: 'shàng',
        line: '请说 上',
        speech: '请说 上。',
        accept: ['少', '伤', '商'],
      },
      {
        kind: 'word',
        text: '上面',
        pinyin: 'shàng miàn',
        line: '请说 上面',
        speech: '请说 上面。',
      },
      {
        kind: 'sentence',
        text: '火箭向上飞',
        pinyin: 'huǒ jiàn xiàng shàng fēi',
        line: '请说 火箭向上飞',
        speech: '请说 火箭向上飞。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「上」！会读「上面」',
    speech: '太棒了！你已经认识上下的“上”字，还会读上面啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
