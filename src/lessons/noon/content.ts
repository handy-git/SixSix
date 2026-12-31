import type { LessonContent } from '@/content/types'

export const noonContent = {
  id: 'noon',
  char: '午',
  pinyin: 'wǔ',
  map: {
    line: '看看中午，认识「午」字吧！',
    lockedLine: '这一关还没开放，先认识「午」字吧！',
    ariaLabel: '看看中午，认识午字',
  },
  // 玩：中午到啦——点一点钟周围的小光斑，把指针一步步拨到正上方十二点，跟着读一遍「午」
  play: {
    line: '点一点，把时钟拨到十二点',
    speech: '中午到啦！时钟还没走到十二点呢。点一点钟周围的小光斑，把指针拨到正上方，跟着读一遍“午”。',
    goal: 3,
    doneSpeech: '时钟走到十二点啦！这就是中午的“午”。',
  },
  // 认：先看一遍「午」的笔顺，再把「中午吃午饭」拆开的字拖回原位
  learn: {
    line: '看一遍「午」怎么写',
    speech: '午，中午的午。先写上面一撇，再写一横，再写一横，最后中间一竖穿下来。',
    sentence: '中午吃午饭',
    doneSpeech: '中午吃午饭！拼好啦！',
    words: [{ text: '中午' }, { text: '午饭' }],
    shape: {
      groups: [[0], [1, 2], [3]],
      tip: '上面一撇戴小帽，两横一竖站得牢',
      parts: [{ text: '午', name: '中午的午' }],
    },
  },
  // 练：听音找字 → 看十二点挂钟找字 → 看撇下两横一竖的字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：中午的「午」',
        speech: '听一听：中午的“午”字。请把它找出来。',
        distractors: ['牛', '中', '子', '日', '口'],
      },
      {
        kind: 'picture',
        line: '看图找字：十二点的挂钟',
        speech: '这是中午十二点的挂钟。请找出“午”字。',
        distractors: ['月', '日', '门', '车', '山'],
      },
      {
        kind: 'shape',
        line: '看字形找字：撇下两横一竖',
        speech: '看字形：上面一撇，两横一竖穿下来。哪个是“午”字？',
        distractors: ['牛', '子', '中', '日', '口'],
      },
    ],
  },
  // 写：四笔描红，先撇，再横，再横，最后竖
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住中午的“午”：先写上面一撇，再写一横，再写一横，最后中间一竖穿下来。按住红点，跟着笔顺写一写吧。',
    doneLine: '「午」写出来了',
    strokeNames: ['撇', '横', '横', '竖'],
  },
  // 说：午 → 中午 → 中午吃午饭
  speak: {
    speech: '请说 午。',
    levels: [
      {
        kind: 'char',
        text: '午',
        pinyin: 'wǔ',
        line: '请说 午',
        speech: '请说 午。',
        accept: ['五', '牛'],
      },
      {
        kind: 'word',
        text: '中午',
        pinyin: 'zhōng wǔ',
        line: '请说 中午',
        speech: '请说 中午。',
      },
      {
        kind: 'sentence',
        text: '中午吃午饭',
        pinyin: 'zhōng wǔ chī wǔ fàn',
        line: '请说 中午吃午饭',
        speech: '请说 中午吃午饭。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「午」！会读「中午」',
    speech: '太棒了！你已经认识中午的“午”字，还会读中午啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
