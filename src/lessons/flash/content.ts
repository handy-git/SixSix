import type { LessonContent } from '@/content/types'

export const flashContent = {
  id: 'flash',
  char: '闪',
  pinyin: 'shǎn',
  map: {
    line: '看看闪电，认识「闪」字吧！',
    lockedLine: '这一关还没开放，先认识「闪」字吧！',
    ariaLabel: '看看闪电，认识闪字',
  },
  // 玩：点亮夜空中的小闪电——点一点云里的小闪电，金光一闪，这一道就亮起来；三道都亮，夜空亮闪闪
  play: {
    line: '点一点，点亮小闪电',
    speech: '天黑啦，云里藏着几道小闪电！点一点把它们点亮，跟着读一遍“闪”。',
    goal: 3,
    doneSpeech: '闪电亮起来啦！这就是闪光的“闪”。',
  },
  // 认：先看一遍「闪」的笔顺，再把「闪电亮晶晶」拆开的字拖回原位
  learn: {
    line: '看一遍「闪」怎么写',
    speech: '闪，闪电的闪。先写门字框：一点，一竖，再写横折钩；门里躲着一个人，先写撇，再写点，人在门里一闪就看不见啦。',
    sentence: '闪电亮晶晶',
    doneSpeech: '闪电亮晶晶！拼好啦！',
    words: [{ text: '闪电' }, { text: '闪光' }],
    shape: {
      groups: [[0, 1, 2], [3, 4]],
      tip: '门字框里藏着一个人',
      parts: [
        { text: '门', name: '门字框', radical: true },
        { text: '人', name: '小个人儿' },
      ],
    },
  },
  // 练：听音找字 → 看夜空闪电找字 → 看门里藏人的字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：闪电的「闪」',
        speech: '听一听：闪电的“闪”字。请把它找出来。',
        distractors: ['间', '问', '闷', '人'],
      },
      {
        kind: 'picture',
        line: '看图找字：夜空中的闪电',
        speech: '这是夜空中劈下来的闪电。请找出“闪”字。',
        distractors: ['雨', '云', '光', '雷'],
      },
      {
        kind: 'shape',
        line: '看字形找字：门里躲着一个人',
        speech: '看字形：门字框里藏着一个人。哪个是“闪”字？',
        distractors: ['间', '问', '闷', '门'],
      },
    ],
  },
  // 写：五笔描红，先门字框（点、竖、横折钩），再里面的人（撇、点）
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住闪电的“闪”：先写门字框，一点，一竖，再写横折钩；门里面写一个人，先撇后点。按住红点，跟着笔顺写一写吧。',
    doneLine: '「闪」写出来了',
    strokeNames: ['点', '竖', '横折钩', '撇', '点'],
  },
  // 说：闪 → 闪电 → 闪电亮晶晶
  speak: {
    speech: '请说 闪。',
    levels: [
      {
        kind: 'char',
        text: '闪',
        pinyin: 'shǎn',
        line: '请说 闪',
        speech: '请说 闪。',
        accept: ['山', '伞'],
      },
      {
        kind: 'word',
        text: '闪电',
        pinyin: 'shǎn diàn',
        line: '请说 闪电',
        speech: '请说 闪电。',
      },
      {
        kind: 'sentence',
        text: '闪电亮晶晶',
        pinyin: 'shǎn diàn liàng jīng jīng',
        line: '请说 闪电亮晶晶',
        speech: '请说 闪电亮晶晶。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「闪」！会读「闪电」',
    speech: '太棒了！你已经认识闪电的“闪”字，还会读闪电啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
