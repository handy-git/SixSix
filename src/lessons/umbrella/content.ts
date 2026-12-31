import type { LessonContent } from '@/content/types'

export const umbrellaContent = {
  id: 'umbrella',
  char: '伞',
  pinyin: 'sǎn',
  map: {
    line: '撑开小伞，认识「伞」字吧！',
    lockedLine: '这一关还没开放，先认识「伞」字吧！',
    ariaLabel: '撑开小伞，认识伞字',
  },
  // 玩：点一点收拢的小伞，把它们一把一把撑开
  play: {
    line: '点一点，撑开小伞',
    speech: '哗啦啦，下雨啦！草地上放着几把收拢的小伞，点一点，把它们一把一把撑开吧！',
    goal: 3,
    doneSpeech: '小伞都撑开啦！这就是雨伞的伞。',
  },
  // 认：先看一遍「伞」的笔顺，再把「小花伞真好看」拆开的字拖回原位
  learn: {
    line: '看一遍「伞」怎么写',
    speech: '伞，雨伞的伞。上面一撇一捺像伞盖，中间一点一撇是伞骨，下面一横一竖是伞杆。',
    sentence: '小花伞真好看',
    doneSpeech: '小花伞真好看！拼好啦！',
    words: [{ text: '雨伞' }, { text: '小伞' }],
    shape: {
      groups: [[0, 1], [2, 3], [4, 5]],
      tip: '撇捺当伞盖，点撇是伞骨，横竖是伞杆',
      parts: [
        { text: '人', name: '伞盖撇捺' },
        { text: '丷', name: '伞骨点撇' },
        { text: '十', name: '伞杆横竖' },
      ],
    },
  },
  // 练：伞主题三题——听雨伞说、看撑开的小伞、看字形（伞盖加伞杆）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听一听：找出「伞」',
        speech: '撑着雨伞挡风雨。请找出「伞」字。',
        distractors: ['雨', '云', '风', '花', '草'],
      },
      {
        kind: 'picture',
        line: '看图找字：撑开的小伞',
        speech: '一把撑开的小伞，下雨时可以遮雨。请找出「伞」字。',
        distractors: ['花', '雨', '扇', '帽', '灯'],
      },
      {
        kind: 'shape',
        line: '看字形找字：伞盖加伞杆',
        speech: '看字形：上面撇捺当伞盖，下面一横一竖当伞杆。哪个是「伞」字？',
        distractors: ['余', '平', '个', '人'],
      },
    ],
  },
  // 写：按笔顺描「伞」六笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住雨伞的“伞”：先写上面一撇一捺，中间写一点一撇，最后写一横一竖。按住红点，跟着笔顺写一写吧。',
    doneLine: '「伞」写出来了',
    strokeNames: ['撇', '捺', '点', '撇', '横', '竖'],
  },
  // 说：伞 → 雨伞 → 小花伞真好看
  speak: {
    speech: '请说 伞。',
    levels: [
      {
        kind: 'char',
        text: '伞',
        pinyin: 'sǎn',
        line: '请说 伞',
        speech: '请说 伞。',
        accept: ['三', '散', '闪'],
      },
      {
        kind: 'word',
        text: '雨伞',
        pinyin: 'yǔ sǎn',
        line: '请说 雨伞',
        speech: '请说 雨伞。',
        accept: ['雨散'],
      },
      {
        kind: 'sentence',
        text: '小花伞真好看。',
        pinyin: 'xiǎo huā sǎn zhēn hǎo kàn',
        line: '请说 小花伞真好看',
        speech: '请说 小花伞真好看。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「伞」！',
    speech: '太棒了！你已经认识了雨伞的伞！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
