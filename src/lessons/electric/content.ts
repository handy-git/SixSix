import type { LessonContent } from '@/content/types'

export const electricContent = {
  id: 'electric',
  char: '电',
  pinyin: 'diàn',
  map: {
    line: '看看电灯，认识「电」字吧！',
    lockedLine: '这一关还没开放，先认识「电」字吧！',
    ariaLabel: '看看电灯，认识电字',
  },
  // 玩：点亮小灯泡——点一挂着的小灯泡，一盏一盏亮起来，跟着读一遍「电」
  play: {
    line: '点一点，点亮小灯泡',
    speech: '天黑啦，小屋里的灯泡还没亮呢！点一挂着的小灯泡，让它一盏一盏亮起来，跟着读一遍“电”。',
    goal: 3,
    doneSpeech: '小灯泡都亮啦！这就是电灯的“电”。',
  },
  // 认：先看一遍「电」的笔顺，再把「电灯亮晶晶」拆开的字拖回原位
  learn: {
    line: '看一遍「电」怎么写',
    speech: '电，电灯的电。先写左边一竖，再写横折，然后里面一横，再写底下一横，最后竖弯钩往右弯出去。',
    sentence: '电灯亮晶晶',
    doneSpeech: '电灯亮晶晶！拼好啦！',
    words: [{ text: '电灯' }, { text: '电话' }],
    shape: {
      groups: [[0, 1, 2, 3], [4]],
      tip: '日字框下面，藏着一个竖弯钩',
      parts: [
        { text: '日', name: '日字框' },
        { text: '乚', name: '竖弯钩' },
      ],
    },
  },
  // 练：听音找字 → 看亮闪闪的灯泡找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：电灯的「电」',
        speech: '听一听：电灯的“电”字。请把它找出来。',
        distractors: ['日', '白', '目', '田'],
      },
      {
        kind: 'picture',
        line: '看图找字：亮闪闪的小灯泡',
        speech: '这是亮闪闪的小灯泡。请找出“电”字。',
        distractors: ['火', '水', '月', '星'],
      },
      {
        kind: 'shape',
        line: '看字形找字：日字加个竖弯钩',
        speech: '看字形：日字下面藏着一个竖弯钩。哪个是“电”字？',
        distractors: ['日', '白', '目', '巴'],
      },
    ],
  },
  // 写：五笔描红，先左竖，再横折，然后里面一横，再底下一横，最后竖弯钩
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住电灯的“电”：先写左边一竖，再写横折，然后里面一横，再写底下一横，最后竖弯钩往右弯出去。按住红点，跟着笔顺写一写吧。',
    doneLine: '「电」写出来了',
    strokeNames: ['竖', '横折', '横', '横', '竖弯钩'],
  },
  // 说：电 → 电灯 → 电灯亮晶晶
  speak: {
    speech: '请说 电。',
    levels: [
      {
        kind: 'char',
        text: '电',
        pinyin: 'diàn',
        line: '请说 电',
        speech: '请说 电。',
        accept: ['点', '店'],
      },
      {
        kind: 'word',
        text: '电灯',
        pinyin: 'diàn dēng',
        line: '请说 电灯',
        speech: '请说 电灯。',
      },
      {
        kind: 'sentence',
        text: '电灯亮晶晶',
        pinyin: 'diàn dēng liàng jīng jīng',
        line: '请说 电灯亮晶晶',
        speech: '请说 电灯亮晶晶。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「电」！会读「电灯」',
    speech: '太棒了！你已经认识电灯的“电”字，还会读电灯啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
