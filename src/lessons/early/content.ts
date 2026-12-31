import type { LessonContent } from '@/content/types'

export const earlyContent = {
  id: 'early',
  char: '早',
  pinyin: 'zǎo',
  map: {
    line: '看看清晨，认识「早」字吧！',
    lockedLine: '这一关还没开放，先认识「早」字吧！',
    ariaLabel: '看看清晨，认识早字',
  },
  // 玩：清晨叫醒——点一点闹钟、小鸟和朝阳，把还在睡的小太阳叫醒，跟着读一遍「早」
  play: {
    line: '点一点，叫醒清晨',
    speech: '天刚亮，小太阳还睡着呢！点一点闹钟、小鸟和朝阳，把清晨叫醒，跟着读一遍“早”。',
    goal: 3,
    doneSpeech: '天亮啦！这就是早晨的“早”。',
  },
  // 认：先看一遍「早」的笔顺，再把「早起身体好」拆开的字拖回原位
  learn: {
    line: '看一遍「早」怎么写',
    speech: '早，早晨的早。上面是个日字，先写一竖、横折，再写里面两横；下面是个十字，先写一横，最后一竖。太阳出来得早，就是早。',
    sentence: '早起身体好',
    doneSpeech: '早起身体好！拼好啦！',
    words: [{ text: '早上' }, { text: '早晨' }],
    shape: {
      groups: [[0, 1, 2, 3], [4, 5]],
      tip: '上面一个日，下面一个十',
      parts: [{ text: '日', name: '小日子' }, { text: '十', name: '十字' }],
    },
  },
  // 练：听音找字 → 看清晨初升的太阳找字 → 看日上加十的字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：早晨的「早」',
        speech: '听一听：早晨的“早”字。请把它找出来。',
        distractors: ['日', '旦', '十', '干'],
      },
      {
        kind: 'picture',
        line: '看图找字：清晨的太阳',
        speech: '这是清晨刚升起的太阳。请找出“早”字。',
        distractors: ['日', '月', '星', '云'],
      },
      {
        kind: 'shape',
        line: '看字形找字：日上加个十',
        speech: '看字形：上面一个日，下面一个十。哪个是“早”字？',
        distractors: ['旦', '口', '田', '土'],
      },
    ],
  },
  // 写：六笔描红，先上日（竖、横折、横、横），再下十（横、竖）
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住早晨的“早”：先写上面日字的一竖，再写横折，然后写里面两横；接着写下面十字的一横，最后一竖。按住红点，跟着笔顺写一写吧。',
    doneLine: '「早」写出来了',
    strokeNames: ['竖', '横折', '横', '横', '横', '竖'],
  },
  // 说：早 → 早上 → 早起身体好
  speak: {
    speech: '请说 早。',
    levels: [
      {
        kind: 'char',
        text: '早',
        pinyin: 'zǎo',
        line: '请说 早',
        speech: '请说 早。',
        accept: ['找', '枣'],
      },
      {
        kind: 'word',
        text: '早上',
        pinyin: 'zǎo shang',
        line: '请说 早上',
        speech: '请说 早上。',
      },
      {
        kind: 'sentence',
        text: '早起身体好',
        pinyin: 'zǎo qǐ shēn tǐ hǎo',
        line: '请说 早起身体好',
        speech: '请说 早起身体好。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「早」！会读「早上」',
    speech: '太棒了！你已经认识早晨的“早”字，还会读早上啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
