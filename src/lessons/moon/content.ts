import type { LessonContent } from '@/content/types'

export const moonContent = {
  id: 'moon',
  char: '月',
  pinyin: 'yuè',
  map: {
    line: '看看弯弯的月亮，认识「月」字吧！',
    lockedLine: '这一关还没开放，先认识「月」字吧！',
    ariaLabel: '弯弯的月亮，认识月字',
  },
  // 玩：拨开挡月亮的云，点一片云它就飘走，月亮慢慢露出来
  play: {
    line: '拨开挡月亮的云',
    speech: '弯弯的月亮躲在云后面啦！点一点，把挡月亮的云拨开，月亮就出来啦！',
    goal: 3,
    doneSpeech: '月亮出来啦！这就是月亮的月。',
  },
  // 认：先看一遍「月」的笔顺，再把「弯弯的月亮」拆开的字拖回原位
  learn: {
    line: '看一遍「月」怎么写',
    speech: '月，月亮的月。外面是弯弯的月亮框，里面两横。',
    sentence: '弯弯的月亮',
    doneSpeech: '弯弯的月亮！拼好啦！',
    words: [{ text: '月亮' }, { text: '月牙' }],
    shape: {
      groups: [[0, 1], [2, 3]],
      tip: '月亮框里两横 = 月',
      parts: [
        { text: '月', name: '月字框', radical: true },
        { text: '二', name: '两横' },
      ],
    },
  },
  // 练：夜空月亮主题三题——听字音、看月亮、看字形（月亮框 + 两横）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：月亮的「月」',
        speech: '听一听：月亮的“月”字。请把它找出来。',
        distractors: ['日', '目', '用', '贝'],
      },
      {
        kind: 'picture',
        line: '看图找字：夜空中的月亮',
        speech: '夜空中挂着弯弯的月亮。请找出月亮的“月”字。',
        distractors: ['日', '山', '星', '石'],
      },
      {
        kind: 'shape',
        line: '看字形找字：月亮框 + 两横',
        speech: '看字形：外面月亮框，里面两横。哪个是月亮的“月”字？',
        distractors: ['日', '目', '用', '口'],
      },
    ],
  },
  // 写：按笔顺描「月」四笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住月亮的“月”：先写撇，再写横折钩，里面两横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「月」写出来了',
    strokeNames: ['撇', '横折钩', '横', '横'],
  },
  // 说：月 → 月亮 → 弯弯的月亮
  speak: {
    speech: '请说 月。',
    levels: [
      {
        kind: 'char',
        text: '月',
        pinyin: 'yuè',
        line: '请说 月',
        speech: '请说 月。',
        accept: ['越', '悦', '跃', '乐'],
      },
      {
        kind: 'word',
        text: '月亮',
        pinyin: 'yuè liang',
        line: '请说 月亮',
        speech: '请说 月亮。',
        accept: ['越亮', '月光'],
      },
      {
        kind: 'sentence',
        text: '弯弯的月亮。',
        pinyin: 'wān wān de yuè liang',
        line: '请说 弯弯的月亮',
        speech: '请说 弯弯的月亮。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「月」！会读「月亮」',
    speech: '太棒了！你已经认识了月亮的“月”字，还会读月亮啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
