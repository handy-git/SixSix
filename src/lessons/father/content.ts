import type { LessonContent } from '@/content/types'

export const fatherContent = {
  id: 'father',
  char: '父',
  pinyin: 'fù',
  map: {
    line: '认识爸爸，认识「父」字吧！',
    lockedLine: '这一关还没开放，先认识「父」字吧！',
    ariaLabel: '认识爸爸，认识父字',
  },
  // 玩：把小爱心送给爸爸，爸爸接住一颗就把宝贝举高一点，三颗都接住就举高高
  play: {
    line: '把小爱心送给爸爸',
    speech: '爸爸要和宝贝玩啦！点一点飘着的小爱心，送给爸爸，跟着读一遍“父”。',
    goal: 3,
    doneSpeech: '爸爸把宝贝举高高！这就是爸爸的“父”。',
  },
  // 认：看一遍「父」的笔顺，再把「父亲爱宝宝」拆开的字拖回原位
  learn: {
    line: '看一遍「父」怎么写',
    speech: '父，爸爸的父。上面先写撇，再写点，接着写长撇，最后一捺舒舒展展。',
    sentence: '父亲爱宝宝',
    doneSpeech: '父亲爱宝宝！拼好啦！',
    words: [{ text: '父亲' }, { text: '父母' }],
    shape: {
      groups: [[0, 1], [2, 3]],
      tip: '上宽下窄，一撇一捺像爸爸张开的手臂',
      parts: [{ text: '父', name: '张开手臂的爸爸' }],
    },
  },
  // 练：听音找字 → 看爸爸抱宝贝找字 → 看张开手臂找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：爸爸的「父」',
        speech: '听一听：爸爸的“父”字。请把它找出来。',
        distractors: ['交', '又', '丈', '大'],
      },
      {
        kind: 'picture',
        line: '看图找字：张开手臂的爸爸',
        speech: '这是张开手臂抱宝贝的爸爸。请找出“父”字。',
        distractors: ['女', '子', '人', '儿'],
      },
      {
        kind: 'shape',
        line: '看字形找字：张开的手臂',
        speech: '看字形：上面一撇一点，下面一撇一捺像张开的手臂。哪个是“父”字？',
        distractors: ['交', '大', '丈', '夕'],
      },
    ],
  },
  // 写：四笔描红，先撇、再点、再长撇，最后捺
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住爸爸的“父”：先写左边的撇，再写右边的点，接着写长撇，最后一捺舒展开。按住红点，跟着笔顺写一写吧。',
    doneLine: '「父」写出来了',
    strokeNames: ['撇', '点', '撇', '捺'],
  },
  // 说：父 → 父亲 → 父亲爱宝宝
  speak: {
    speech: '请说 父。',
    levels: [
      {
        kind: 'char',
        text: '父',
        pinyin: 'fù',
        line: '请说 父',
        speech: '请说 父。',
        accept: ['付', '富', '腹'],
      },
      {
        kind: 'word',
        text: '父亲',
        pinyin: 'fù qīn',
        line: '请说 父亲',
        speech: '请说 父亲。',
      },
      {
        kind: 'sentence',
        text: '父亲爱宝宝',
        pinyin: 'fù qīn ài bǎo bǎo',
        line: '请说 父亲爱宝宝',
        speech: '请说 父亲爱宝宝。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「父」！会读「父亲」',
    speech: '太棒了！你已经认识爸爸的“父”字，还会读父亲啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
