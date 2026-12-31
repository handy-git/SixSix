import type { LessonContent } from '@/content/types'

export const mouthContent = {
  id: 'mouth',
  char: '口',
  pinyin: 'kǒu',
  map: {
    line: '喂小河马吃果子，认识「口」字吧！',
    lockedLine: '这一关还没开放，先认识「口」字吧！',
    ariaLabel: '喂小河马吃果子，认识口字',
  },
  // 玩：喂小河马——把果子送进它张开的大嘴巴，喂饱三颗它就笑哈哈
  play: {
    line: '把果子喂给小河马',
    speech: '小河马张着大嘴巴，肚子饿啦。把果子喂到它的嘴里，让它吃个饱吧！',
    goal: 3,
    doneSpeech: '小河马吃饱啦，笑哈哈！这就是嘴巴的口。',
  },
  // 认：先看一遍「口」的笔顺，再把「张开口笑哈哈」拆开的字拖回原位
  learn: {
    line: '看一遍「口」怎么写',
    speech: '口，嘴巴的口。像一个方方的小嘴巴，先写左边一竖，再横折，最后一横封口。',
    sentence: '张开口笑哈哈',
    doneSpeech: '张开口笑哈哈！拼好啦！',
    words: [{ text: '门口' }, { text: '开口' }],
    shape: {
      groups: [[0, 1], [2]],
      tip: '方方一个小方框，最后一横封口',
      parts: [
        { text: '方框', name: '方方的框' },
        { text: '一', name: '封口横' },
      ],
    },
  },
  // 练：口主题三题——听吃东西声、看河马大嘴巴、看字形（方框 + 封口横）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：嘴巴的「口」',
        speech: '听，吃东西的小声音。请找出「口」字。',
        distractors: ['日', '月', '木', '火'],
      },
      {
        kind: 'picture',
        line: '看图找字：河马的大嘴巴',
        speech: '小河马张开大嘴巴，要吃果子啦。请找出「口」字。',
        distractors: ['山', '石', '月', '门'],
      },
      {
        kind: 'shape',
        line: '看字形找字：方框加封口横',
        speech: '看字形：方方一个小方框，最后一横封口。哪个是「口」字？',
        distractors: ['木', '火', '山', '石'],
      },
    ],
  },
  // 写：按笔顺描「口」三笔：竖、横折、横
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住嘴巴的“口”：先写左边一竖，再横折，最后一横封口。按住红点，跟着笔顺写一写吧。',
    doneLine: '「口」写出来了',
    strokeNames: ['竖', '横折', '横'],
  },
  // 说：口 → 门口 → 张开口笑哈哈
  speak: {
    speech: '请说 口。',
    levels: [
      {
        kind: 'char',
        text: '口',
        pinyin: 'kǒu',
        line: '请说 口',
        speech: '请说 口。',
        accept: ['扣'],
      },
      {
        kind: 'word',
        text: '门口',
        pinyin: 'mén kǒu',
        line: '请说 门口',
        speech: '请说 门口。',
        accept: ['门扣'],
      },
      {
        kind: 'sentence',
        text: '张开口笑哈哈。',
        pinyin: 'zhāng kāi kǒu xiào hā hā',
        line: '请说 张开口笑哈哈',
        speech: '请说 张开口笑哈哈。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「口」！',
    speech: '太棒了！你已经认识了口！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
