import type { LessonContent } from '@/content/types'

export const carContent = {
  id: 'car',
  char: '车',
  pinyin: 'chē',
  map: {
    line: '洗小汽车，认识「车」字吧！',
    lockedLine: '这一关还没开放，先认识「车」字吧！',
    ariaLabel: '洗小汽车，认识车字',
  },
  // 玩：给弄脏的小汽车洗澡——点掉车身上的三个肥皂泡，泥点跟着泡一起洗干净
  play: {
    line: '点一点泡泡，洗干净小汽车',
    speech: '小汽车身上弄脏啦！点一点泡泡，帮它把身上洗得干干净净吧。',
    goal: 3,
    doneSpeech: '洗干净啦！这就是汽车的车。',
  },
  // 认：先看一遍「车」的笔顺，再把「爸爸开汽车」拆开的字拖回原位
  learn: {
    line: '看一遍「车」怎么写',
    speech: '车，汽车的车。上面一横，中间撇折，下面一横一竖。',
    sentence: '爸爸开汽车',
    doneSpeech: '爸爸开汽车！拼好啦！',
    words: [{ text: '汽车' }, { text: '火车' }],
    shape: {
      groups: [[0, 1, 2], [3]],
      tip: '横 + 撇折 + 横 + 竖',
      parts: [
        { text: '横', name: '第一笔横' },
        { text: '撇折', name: '第二笔撇折' },
        { text: '横', name: '第三笔横' },
        { text: '竖', name: '第四笔竖' },
      ],
    },
  },
  // 练：车主题三题——听嘀嘀声、看小汽车、看字形（横撇折横竖）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：嘀嘀嘀的小汽车',
        speech: '听，小汽车嘀嘀嘀地开过来。请找出「车」字。',
        distractors: ['汽', '轮', '马', '火'],
      },
      {
        kind: 'picture',
        line: '看图找字：小汽车',
        speech: '这是一辆小汽车。请找出汽车的「车」字。',
        distractors: ['日', '月', '山', '石'],
      },
      {
        kind: 'shape',
        line: '看字形找字：横撇折横竖',
        speech: '看字形：上面一横，中间撇折，下面一横一竖。哪个是「车」字？',
        distractors: ['午', '牛', '干', '丰'],
      },
    ],
  },
  // 写：按笔顺描「车」四笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住汽车的“车”：先写一横，再写撇折，然后一横，最后一竖。按住红点，跟着笔顺写一写吧。',
    doneLine: '「车」写出来了',
    strokeNames: ['横', '撇折', '横', '竖'],
  },
  // 说：车 → 汽车 → 爸爸开汽车
  speak: {
    speech: '请说 车。',
    levels: [
      {
        kind: 'char',
        text: '车',
        pinyin: 'chē',
        line: '请说 车',
        speech: '请说 车。',
        accept: ['扯', '彻', '尺'],
      },
      {
        kind: 'word',
        text: '汽车',
        pinyin: 'qì chē',
        line: '请说 汽车',
        speech: '请说 汽车。',
        accept: ['气车'],
      },
      {
        kind: 'sentence',
        text: '爸爸开汽车。',
        pinyin: 'bà ba kāi qì chē',
        line: '请说 爸爸开汽车',
        speech: '请说 爸爸开汽车。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「车」！会读「汽车」',
    speech: '太棒了！你已经认识了汽车的“车”字！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
