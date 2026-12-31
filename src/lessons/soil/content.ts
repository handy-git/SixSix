import type { LessonContent } from '@/content/types'

export const soilContent = {
  id: 'soil',
  char: '土',
  pinyin: 'tǔ',
  map: {
    line: '在泥土里种小花，认识「土」字吧！',
    lockedLine: '这一关还没开放，先认识「土」字吧！',
    ariaLabel: '泥土种花，认识土字',
  },
  // 玩：给三粒小种子盖上泥土，种子发芽开出小花
  play: {
    line: '点一点泥土，盖好小种子',
    speech: '小种子躺在泥土里啦！点一点泥土把种子盖好，让它发芽开花吧！',
    goal: 3,
    doneSpeech: '小花从土里钻出来啦！这就是泥土的“土”。',
  },
  // 认：看一遍「土」的笔顺，再把「小花种在土里」拆开的字拖回原位
  learn: {
    line: '看一遍「土」怎么写',
    speech: '土，泥土的土。先写一横，中间一竖站下来，最后写一横托住。',
    sentence: '小花种在土里',
    doneSpeech: '小花种在土里！拼好啦！',
    words: [{ text: '泥土' }, { text: '土地' }],
    shape: {
      groups: [[0, 1], [2]],
      tip: '上横短，下横长，一竖站在中间',
      parts: [{ text: '土', name: '两横一竖' }],
    },
  },
  // 练：听音找字 → 看软软的泥土找字 → 看两横一竖找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：泥土的「土」',
        speech: '听一听：泥土的“土”字。请把它找出来。',
        distractors: ['王', '工', '干', '士'],
      },
      {
        kind: 'picture',
        line: '看图找字：软软的泥土',
        speech: '这是软软的泥土，小花就长在土里。请找出“土”字。',
        distractors: ['水', '石', '山', '日'],
      },
      {
        kind: 'shape',
        line: '看字形找字：两横一竖',
        speech: '看字形：上横短，下横长，一竖站在中间。哪个是“土”字？',
        distractors: ['王', '工', '干', '士'],
      },
    ],
  },
  // 写：三笔描红，先上横，再中间竖，最后下横
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住泥土的“土”：先写上面短横，再写中间一竖，最后写下面长横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「土」写出来了',
    strokeNames: ['横', '竖', '横'],
  },
  // 说：土 → 泥土 → 小花种在土里
  speak: {
    speech: '请说 土。',
    levels: [
      {
        kind: 'char',
        text: '土',
        pinyin: 'tǔ',
        line: '请说 土',
        speech: '请说 土。',
        accept: ['吐', '兔', '图'],
      },
      {
        kind: 'word',
        text: '泥土',
        pinyin: 'ní tǔ',
        line: '请说 泥土',
        speech: '请说 泥土。',
      },
      {
        kind: 'sentence',
        text: '小花种在土里',
        pinyin: 'xiǎo huā zhòng zài tǔ lǐ',
        line: '请说 小花种在土里',
        speech: '请说 小花种在土里。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「土」！会读「泥土」',
    speech: '太棒了！你已经认识泥土的“土”字，还会读泥土啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
