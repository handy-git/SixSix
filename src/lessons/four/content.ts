import type { LessonContent } from '@/content/types'

export const fourContent = {
  id: 'four',
  char: '四',
  pinyin: 'sì',
  map: {
    line: '敲响四只小鼓，认识「四」字吧！',
    lockedLine: '这一关还没开放，先认识「四」字吧！',
    ariaLabel: '敲响四只小鼓，认识四字',
  },
  // 玩：四只小鼓排成一排，点一只敲响一只，四只都咚咚响起来
  play: {
    line: '点一点，敲响四只小鼓',
    speech: '咚咚咚！小鼓排成一排等着呢。点一点小鼓，把四只小鼓都敲响吧，跟着读一遍“四”。',
    goal: 4,
    doneSpeech: '四只小鼓都敲响啦！一二三四的四，就是这个四。',
  },
  // 认：先看一遍「四」的笔顺，再把「四只小鼓响」拆开的字拖回原位
  learn: {
    line: '看一遍「四」怎么写',
    speech: '四，一二三四的四。先写左边一竖，再写横折，然后里面一撇，接着写竖弯，最后底下一横，方方的一个大口框。',
    sentence: '四只小鼓响',
    doneSpeech: '四只小鼓响！拼好啦！',
    words: [{ text: '四个' }, { text: '四只' }],
    shape: {
      groups: [[0, 1, 4], [2, 3]],
      tip: '大口框里面，一撇一竖弯',
      parts: [
        { text: '囗', name: '大口框' },
        { text: '儿', name: '里面一撇一竖弯' },
      ],
    },
  },
  // 练：听音找字 → 看四只小鼓找字 → 看大口框字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：一二三四的「四」',
        speech: '听一听：一二三四的“四”字。请把它找出来。',
        distractors: ['口', '田', '西', '日'],
      },
      {
        kind: 'picture',
        line: '看图找字：四只小鼓',
        speech: '四只小鼓排成一排。请找出“四”字。',
        distractors: ['一', '二', '三', '十'],
      },
      {
        kind: 'shape',
        line: '看字形找字：大口框里面藏一撇',
        speech: '看字形：大口框里面有一撇一竖弯。哪个是“四”字？',
        distractors: ['口', '田', '目', '西'],
      },
    ],
  },
  // 写：五笔描红，先左竖，再横折，然后里面一撇，接着竖弯，最后底下一横
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住一二三四的“四”：先写左边一竖，再写横折，然后写里面一撇，接着写竖弯，最后写底下一横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「四」写出来了',
    strokeNames: ['竖', '横折', '撇', '竖弯', '横'],
  },
  // 说：四 → 四个 → 四只小鼓响
  speak: {
    speech: '请说 四。',
    levels: [
      {
        kind: 'char',
        text: '四',
        pinyin: 'sì',
        line: '请说 四',
        speech: '请说 四。',
        accept: ['寺'],
      },
      {
        kind: 'word',
        text: '四个',
        pinyin: 'sì gè',
        line: '请说 四个',
        speech: '请说 四个。',
      },
      {
        kind: 'sentence',
        text: '四只小鼓响',
        pinyin: 'sì zhī xiǎo gǔ xiǎng',
        line: '请说 四只小鼓响',
        speech: '请说 四只小鼓响。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「四」！会读「四个」',
    speech: '太棒了！你已经认识一二三四的“四”字，还会读四个啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
