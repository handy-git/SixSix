import type { LessonContent } from '@/content/types'

export const oneContent = {
  id: 'one',
  char: '一',
  pinyin: 'yī',
  map: {
    line: '点亮星星，认识「一」字吧！',
    lockedLine: '这一关还没开放，先认识「一」字吧！',
    ariaLabel: '点亮星星，认识一字',
  },
  // 玩：夜空中三颗小星星，点一点把它们都点亮
  play: {
    line: '点亮小星星',
    speech: '夜空中有三颗小星星，点一点，把它们都点亮吧！',
    goal: 3,
    doneSpeech: '三颗星星都亮啦！这就是数字一的“一”。',
  },
  // 认：先看一遍「一」的笔顺，再把「一颗星亮晶晶」拆开的字拖回原位
  learn: {
    line: '看一遍「一」怎么写',
    speech: '一，一个的一。只有长长的一横，从左边写到右边。',
    sentence: '一颗星亮晶晶',
    doneSpeech: '一颗星亮晶晶！拼好啦！',
    words: [{ text: '一颗' }, { text: '一个' }],
    shape: {
      groups: [[0]],
      tip: '长长的一横 = 一',
      parts: [{ text: '一', name: '长横' }],
    },
  },
  // 练：星星主题三题——听音找字 → 看星星找字 → 看字形找字（长横）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：数字一的「一」',
        speech: '听一听：数字一的“一”字。请把它找出来。',
        distractors: ['二', '三', '十', '丁'],
      },
      {
        kind: 'picture',
        line: '看图找字：一颗小星星',
        speech: '这是一颗小星星。请找出“一”字。',
        distractors: ['日', '月', '山', '木'],
      },
      {
        kind: 'shape',
        line: '看字形找字：长长的一横',
        speech: '看字形：只有长长的一横，从左边写到右边。哪个是“一”字？',
        distractors: ['二', '三', '十', '人'],
      },
    ],
  },
  // 写：按笔顺描「一」，只有一笔长横
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住数字一的“一”：只有一笔，长长的一横，从左边写到右边。按住红点，跟着笔顺写一写吧。',
    doneLine: '「一」写出来了',
    strokeNames: ['横'],
  },
  // 说：一 → 一颗 → 一颗星亮晶晶
  speak: {
    speech: '请说 一。',
    levels: [
      {
        kind: 'char',
        text: '一',
        pinyin: 'yī',
        line: '请说 一',
        speech: '请说 一。',
        accept: ['衣', '医', '依', '意'],
      },
      {
        kind: 'word',
        text: '一颗',
        pinyin: 'yī kē',
        line: '请说 一颗',
        speech: '请说 一颗。',
        accept: ['一哥', '一克'],
      },
      {
        kind: 'sentence',
        text: '一颗星亮晶晶。',
        pinyin: 'yī kē xīng liàng jīng jīng',
        line: '请说 一颗星亮晶晶',
        speech: '请说 一颗星亮晶晶。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「一」！会读「一颗」',
    speech: '太棒了！你已经认识了数字一的“一”字，还会读一颗啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
