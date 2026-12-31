import type { LessonContent } from '@/content/types'

export const baContent = {
  id: 'ba',
  char: '巴',
  pinyin: 'bā',
  map: {
    line: '点点小尾巴，认识「巴」字吧！',
    lockedLine: '这一关还没开放，先认识「巴」字吧！',
    ariaLabel: '点点小尾巴，认识巴字',
  },
  // 玩：小动物躲在灌木后面，只露出尾巴；点一点尾巴，把藏着的小动物找出来
  play: {
    line: '点一点尾巴，找出小动物',
    speech: '小松鼠和小兔躲起来啦！它们的尾巴露在外面，点一点尾巴，把它们找出来吧。',
    goal: 3,
    doneSpeech: '找到啦！这就是尾巴的巴。',
  },
  // 认：先看一遍「巴」的笔顺，再把「松鼠大尾巴」拆开的字拖回原位
  learn: {
    line: '看一遍「巴」怎么写',
    speech: '巴，尾巴的巴。先写横折，再写一竖，然后一横，最后竖弯钩。',
    sentence: '松鼠大尾巴',
    doneSpeech: '松鼠大尾巴！拼好啦！',
    words: [{ text: '尾巴' }, { text: '大巴' }],
    shape: {
      groups: [[0, 1, 2], [3]],
      tip: '横折 + 竖 + 横 + 竖弯钩',
      parts: [
        { text: '横折', name: '第一笔横折' },
        { text: '竖', name: '第二笔竖' },
        { text: '横', name: '第三笔横' },
        { text: '竖弯钩', name: '第四笔竖弯钩' },
      ],
    },
  },
  // 练：尾巴主题三题——听甩尾巴的声音、看大尾巴、看字形（横折竖横竖弯钩）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：甩着尾巴跑过来',
        speech: '听，小动物甩着大尾巴跑过来。请找出「巴」字。',
        distractors: ['尾', '耳', '目', '毛'],
      },
      {
        kind: 'picture',
        line: '看图找字：小动物的大尾巴',
        speech: '这是小动物毛茸茸的大尾巴。请找出尾巴的「巴」字。',
        distractors: ['日', '月', '山', '火'],
      },
      {
        kind: 'shape',
        line: '看字形找字：横折竖横竖弯钩',
        speech: '看字形：横折、竖、横、竖弯钩。哪个是「巴」字？',
        distractors: ['已', '己', '色', '台'],
      },
    ],
  },
  // 写：按笔顺描「巴」四笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住尾巴的“巴”：先写横折，再写一竖，然后一横，最后竖弯钩。按住红点，跟着笔顺写一写吧。',
    doneLine: '「巴」写出来了',
    strokeNames: ['横折', '竖', '横', '竖弯钩'],
  },
  // 说：巴 → 尾巴 → 松鼠大尾巴
  speak: {
    speech: '请说 巴。',
    levels: [
      {
        kind: 'char',
        text: '巴',
        pinyin: 'bā',
        line: '请说 巴',
        speech: '请说 巴。',
        accept: ['八', '拔', '把'],
      },
      {
        kind: 'word',
        text: '尾巴',
        pinyin: 'wěi ba',
        line: '请说 尾巴',
        speech: '请说 尾巴。',
        accept: ['尾马'],
      },
      {
        kind: 'sentence',
        text: '松鼠大尾巴。',
        pinyin: 'sōng shǔ dà wěi ba',
        line: '请说 松鼠大尾巴',
        speech: '请说 松鼠大尾巴。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「巴」！会读「尾巴」',
    speech: '太棒了！你已经认识了尾巴的“巴”字！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
