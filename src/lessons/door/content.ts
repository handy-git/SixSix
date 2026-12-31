import type { LessonContent } from '@/content/types'

export const doorContent = {
  id: 'door',
  char: '门',
  pinyin: 'mén',
  map: {
    line: '敲敲小木门，认识「门」字吧！',
    lockedLine: '这一关还没开放，先认识「门」字吧！',
    ariaLabel: '敲门找朋友，认识门字',
  },
  // 玩：敲敲门找朋友——敲三下小木门，门慢慢打开，好朋友从门后跳出来
  play: {
    line: '敲敲门，找朋友',
    speech: '小木门关着，好朋友在门后面等你。敲一敲小门，把它打开吧！',
    goal: 3,
    doneSpeech: '门打开啦！欢迎好朋友，这就是大门的门。',
  },
  // 认：先看一遍「门」的笔顺，再把「打开小木门」拆开的字拖回原位
  learn: {
    line: '看一遍「门」怎么写',
    speech: '门，大门的门。先写点，再写竖，最后横折钩，就是一扇小木门。',
    sentence: '打开小木门',
    doneSpeech: '打开小木门！拼好啦！',
    words: [{ text: '大门' }, { text: '开门' }],
    shape: {
      groups: [[0], [1, 2]],
      tip: '点 + 竖 + 横折钩 = 门',
      parts: [
        { text: '丶', name: '点' },
        { text: '丨', name: '竖' },
        { text: '𠃌', name: '横折钩' },
      ],
    },
  },
  // 练：门主题三题——听敲门声、看小木门、看字形（点 + 竖 + 横折钩）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：大门的「门」',
        speech: '听一听：大门的“门”字。请把它找出来。',
        distractors: ['们', '闷', '问', '间'],
      },
      {
        kind: 'picture',
        line: '看图找字：小木门',
        speech: '这是一扇小木门。请找出大门的“门”字。',
        distractors: ['窗', '墙', '日', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：点 + 竖 + 横折钩',
        speech: '看字形：上面一点，左边一竖，右边横折钩。哪个是大门的“门”字？',
        distractors: ['问', '闪', '日', '口'],
      },
    ],
  },
  // 写：按笔顺描「门」三笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住大门的“门”：先写一点，再写左边一竖，最后横折钩。按住红点，跟着笔顺写一写吧。',
    doneLine: '「门」写出来了',
    strokeNames: ['点', '竖', '横折钩'],
  },
  // 说：门 → 大门 → 打开小木门
  speak: {
    speech: '请说 门。',
    levels: [
      {
        kind: 'char',
        text: '门',
        pinyin: 'mén',
        line: '请说 门',
        speech: '请说 门。',
        accept: ['们', '闷', '满'],
      },
      {
        kind: 'word',
        text: '大门',
        pinyin: 'dà mén',
        line: '请说 大门',
        speech: '请说 大门。',
        accept: ['大们'],
      },
      {
        kind: 'sentence',
        text: '打开小木门。',
        pinyin: 'dǎ kāi xiǎo mù mén',
        line: '请说 打开小木门',
        speech: '请说 打开小木门。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「门」！会读「大门」',
    speech: '太棒了！你已经认识了大门的“门”字，还会读大门啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
