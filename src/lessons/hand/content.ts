import type { LessonContent } from '@/content/types'

export const handContent = {
  id: 'hand',
  char: '手',
  pinyin: 'shǒu',
  map: {
    line: '拍拍小手，认识「手」字吧！',
    lockedLine: '这一关还没开放，先认识「手」字吧！',
    ariaLabel: '拍拍小手，认识手字',
  },
  // 玩：点小手印章，在画板上盖出彩色小手印，每盖一个听一遍「手」
  play: {
    line: '点一点，盖小手印',
    speech: '小手拍拍，印章盖一盖！点一点小手印章，跟着读一遍“手”。',
    goal: 3,
    doneSpeech: '三个小手印都盖好啦！这就是小手的“手”。',
  },
  // 认：先看一遍「手」的笔顺，再把「我有一双小手」拆开的字拖回原位
  learn: {
    line: '看一遍「手」怎么写',
    speech: '手，小手的手。先写一撇，再写两横，最后竖钩勾起来。',
    sentence: '我有一双小手',
    doneSpeech: '我有一双小手！拼好啦！',
    words: [{ text: '小手' }, { text: '拍手' }],
    shape: {
      groups: [[0, 1, 2], [3]],
      tip: '一撇两横，竖钩勾起来',
      parts: [{ text: '手', name: '一只小手' }],
    },
  },
  // 练：听音找字 → 看一双小手找字 → 看字形（一撇两横竖钩）找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：小手的「手」',
        speech: '听一听：小手的“手”字。请把它找出来。',
        distractors: ['毛', '于', '才', '丰'],
      },
      {
        kind: 'picture',
        line: '看图找字：一双小手',
        speech: '这是一双小手。请找出“手”字。',
        distractors: ['口', '日', '月', '人'],
      },
      {
        kind: 'shape',
        line: '看字形找字：一撇两横竖钩',
        speech: '看字形：先一撇，两横并排，最后竖钩勾起来。哪个是“手”字？',
        distractors: ['毛', '于', '丰', '干'],
      },
    ],
  },
  // 写：四笔描红，先撇，再两横，最后竖钩
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住小手的“手”：先写一撇，再写两横，最后写竖钩勾起来。按住红点，跟着笔顺写一写吧。',
    doneLine: '「手」写出来了',
    strokeNames: ['撇', '横', '横', '竖钩'],
  },
  // 说：手 → 小手 → 我有一双小手
  speak: {
    speech: '请说 手。',
    levels: [
      {
        kind: 'char',
        text: '手',
        pinyin: 'shǒu',
        line: '请说 手',
        speech: '请说 手。',
        accept: ['首', '守', '收'],
      },
      {
        kind: 'word',
        text: '小手',
        pinyin: 'xiǎo shǒu',
        line: '请说 小手',
        speech: '请说 小手。',
        accept: ['小守'],
      },
      {
        kind: 'sentence',
        text: '我有一双小手。',
        pinyin: 'wǒ yǒu yī shuāng xiǎo shǒu',
        line: '请说 我有一双小手',
        speech: '请说 我有一双小手。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「手」！会读「小手」',
    speech: '太棒了！你已经认识小手的“手”字，还会读小手啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
