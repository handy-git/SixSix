import type { LessonContent } from '@/content/types'

export const fireContent = {
  id: 'fire',
  char: '火',
  pinyin: 'huǒ',
  map: {
    line: '点起小火苗，认识「火」字吧！',
    lockedLine: '这一关还没开放，先认识「火」字吧！',
    ariaLabel: '小火苗，认识火字',
  },
  // 玩：暖暖的小火堆——点一点小火苗，火苗一跳一跳长大，照亮夜晚
  play: {
    line: '点一点小火苗，让它暖起来',
    speech: '天黑啦，暖暖的小火堆照亮了大家。点一点小火苗，让它跳一跳吧！',
    goal: 3,
    doneSpeech: '小火苗暖洋洋！这就是大火的火。',
  },
  // 认：先看一遍「火」的笔顺，再把「小火苗暖洋洋」拆开的字拖回原位
  learn: {
    line: '看一遍「火」怎么写',
    speech: '火，火车的火。上面一点，左边一撇，右边一撇，再写一捺。',
    sentence: '小火苗暖洋洋',
    doneSpeech: '小火苗暖洋洋！拼好啦！',
    words: [{ text: '火车' }, { text: '火苗' }],
    shape: {
      groups: [[0, 1], [2, 3]],
      tip: '一点加撇捺，张开像火苗',
      parts: [
        { text: '丶', name: '点', radical: true },
        { text: '丿', name: '撇' },
        { text: '丿', name: '撇' },
        { text: '㇏', name: '捺' },
      ],
    },
  },
  // 练：火主题三题——听噼啪声、看小火苗、看字形（点 + 撇捺）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听噼啪声：找出「火」',
        speech: '听，小火苗噼噼啪啪响。请找出「火」字。',
        distractors: ['水', '木', '日', '山'],
      },
      {
        kind: 'picture',
        line: '看图找字：暖暖的小火苗',
        speech: '暖暖的小火苗，照亮了夜晚。请找出「火」字。',
        distractors: ['山', '日', '月', '木'],
      },
      {
        kind: 'shape',
        line: '看字形找字：一点加撇捺',
        speech: '看字形：上面一点，两边撇捺张开。哪个是「火」字？',
        distractors: ['水', '木', '永', '大'],
      },
    ],
  },
  // 写：按笔顺描「火」四笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住大火的“火”：上面一点，先写左边一撇，再写右边一撇，最后写一捺。按住红点，跟着笔顺写一写吧。',
    doneLine: '「火」写出来了',
    strokeNames: ['点', '撇', '撇', '捺'],
  },
  // 说：火 → 火车 → 小火苗暖洋洋
  speak: {
    speech: '请说 火。',
    levels: [
      {
        kind: 'char',
        text: '火',
        pinyin: 'huǒ',
        line: '请说 火',
        speech: '请说 火。',
        accept: ['货', '伙'],
      },
      {
        kind: 'word',
        text: '火车',
        pinyin: 'huǒ chē',
        line: '请说 火车',
        speech: '请说 火车。',
        accept: ['伙车'],
      },
      {
        kind: 'sentence',
        text: '小火苗暖洋洋。',
        pinyin: 'xiǎo huǒ miáo nuǎn yáng yáng',
        line: '请说 小火苗暖洋洋',
        speech: '请说 小火苗暖洋洋。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「火」！',
    speech: '太棒了！你已经认识了火，还会读火车啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
