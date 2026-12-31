import type { LessonContent } from '@/content/types'

export const smallContent = {
  id: 'small',
  char: '小',
  pinyin: 'xiǎo',
  map: {
    line: '认识小猫咪，学写「小」字吧！',
    lockedLine: '这一关还没开放，先认识「小」字吧！',
    ariaLabel: '小猫咪找「小」字',
  },
  // 玩：三只小猫咪躲在绒球后面，点一下绒球把小猫找出来，每找一只听一遍「小」
  play: {
    line: '点一点，找出小猫咪',
    speech: '三只小猫咪躲在绒球后面啦！点一下绒球，把小猫咪找出来吧！',
    goal: 3,
    doneSpeech: '三只小猫咪都找到啦！这就是大小的“小”。',
  },
  // 认：先看一遍「小」的笔顺，再把「小猫喵喵叫」拆开的字拖回原位
  learn: {
    line: '看一遍「小」怎么写',
    speech: '小，大小的小。先写中间竖钩，再写左边撇，最后写右边点。',
    sentence: '小猫喵喵叫',
    doneSpeech: '小猫喵喵叫！拼好啦！',
    words: [{ text: '小猫' }, { text: '大小' }],
    shape: {
      groups: [[0], [1], [2]],
      tip: '竖钩 + 撇 + 点 = 小',
      parts: [
        { text: '亅', name: '中间竖钩' },
        { text: '丿', name: '左边一撇' },
        { text: '丶', name: '右边一点' },
      ],
    },
  },
  // 练：小猫咪主题三题——听叫声、看小猫、看字形（竖钩 + 撇点）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：小猫咪的「小」',
        speech: '听，小猫咪喵喵叫。请找出「小」字。',
        distractors: ['少', '心', '三', '大'],
      },
      {
        kind: 'picture',
        line: '看图找字：可爱的小猫咪',
        speech: '这是一只小猫咪。请找出「小」字。',
        distractors: ['大', '日', '月', '石'],
      },
      {
        kind: 'shape',
        line: '看字形找字：竖钩加撇点',
        speech: '看字形：中间竖钩，左边一撇，右边一点。哪个是「小」字？',
        distractors: ['少', '尖', '大', '心'],
      },
    ],
  },
  // 写：按笔顺描「小」三笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住大小的“小”：先写中间竖钩，再写左边一撇，最后写右边一点。按住红点，跟着笔顺写一写吧。',
    doneLine: '「小」写出来了',
    strokeNames: ['竖钩', '撇', '点'],
  },
  // 说：小 → 小猫 → 小猫喵喵叫
  speak: {
    speech: '请说 小。',
    levels: [
      {
        kind: 'char',
        text: '小',
        pinyin: 'xiǎo',
        line: '请说 小',
        speech: '请说 小。',
        accept: ['少', '晓', '笑'],
      },
      {
        kind: 'word',
        text: '小猫',
        pinyin: 'xiǎo māo',
        line: '请说 小猫',
        speech: '请说 小猫。',
        accept: ['小毛'],
      },
      {
        kind: 'sentence',
        text: '小猫喵喵叫。',
        pinyin: 'xiǎo māo miāo miāo jiào',
        line: '请说 小猫喵喵叫',
        speech: '请说 小猫喵喵叫。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「小」！会读「小猫」',
    speech: '太棒了！你已经认识大小的“小”字，还会读小猫啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
