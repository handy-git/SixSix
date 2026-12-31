import type { LessonContent } from '@/content/types'

export const buContent = {
  id: 'bu',
  char: '不',
  pinyin: 'bù',
  map: {
    line: '摆摆手说「不」，认识「不」字吧！',
    lockedLine: '这一关还没开放，先认识「不」字吧！',
    ariaLabel: '摆摆手说不，认识不字',
  },
  // 玩：摆手拒绝——点一点桌上的小点心，给它们盖上禁止小标记，跟着摇头说“不”
  play: {
    line: '摆摆手，说不要',
    speech: '小糖果、小饼干都摆在桌上啦！点一点要摆手拒绝的小点心，跟着老师一起摇头说“不”。',
    goal: 3,
    doneSpeech: '对啦！摆手说“不”，这就是不要的“不”。',
  },
  // 认：先看一遍「不」的笔顺，再把「不要哭鼻子」拆开的字拖回原位
  learn: {
    line: '看一遍「不」怎么写',
    speech: '不，不要的不。先写上面一横，再往左撇下来，然后写中间一竖，最后右边点上一点。',
    sentence: '不要哭鼻子',
    doneSpeech: '不要哭鼻子！拼好啦！',
    words: [{ text: '不要' }, { text: '不对' }],
    shape: {
      groups: [[0, 1, 2, 3]],
      tip: '一横一撇一竖，旁边点一点',
      parts: [{ text: '不', name: '不要的不' }],
    },
  },
  // 练：听音找字 → 看摆手摇头找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：不要的「不」',
        speech: '听一听：不要的“不”字。请把它找出来。',
        distractors: ['下', '个', '木', '本'],
      },
      {
        kind: 'picture',
        line: '看图找字：摆手摇头说不要',
        speech: '这是摆手摇头说“不”的样子。请找出“不”字。',
        distractors: ['下', '个', '木', '千'],
      },
      {
        kind: 'shape',
        line: '看字形找字：一横一撇一竖一点',
        speech: '看字形：上面一横，往左一撇，中间一竖，右边一点。哪个是“不”字？',
        distractors: ['下', '个', '木', '本'],
      },
    ],
  },
  // 写：四笔描红，先横，再撇，然后竖，最后点
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住不要的“不”：先写上面一横，再往左撇下来，然后写中间一竖，最后右边点上一点。按住红点，跟着笔顺写一写吧。',
    doneLine: '「不」写出来了',
    strokeNames: ['横', '撇', '竖', '点'],
  },
  // 说：不 → 不要 → 不要哭鼻子
  speak: {
    speech: '请说 不。',
    levels: [
      {
        kind: 'char',
        text: '不',
        pinyin: 'bù',
        line: '请说 不',
        speech: '请说 不。',
        accept: ['布', '步'],
      },
      {
        kind: 'word',
        text: '不要',
        pinyin: 'bù yào',
        line: '请说 不要',
        speech: '请说 不要。',
      },
      {
        kind: 'sentence',
        text: '不要哭鼻子',
        pinyin: 'bù yào kū bí zi',
        line: '请说 不要哭鼻子',
        speech: '请说 不要哭鼻子。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「不」！会读「不要」',
    speech: '太棒了！你已经认识不要的“不”字，还会读不要啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
