import type { LessonContent } from '@/content/types'

export const birdContent = {
  id: 'bird',
  char: '鸟',
  pinyin: 'niǎo',
  map: {
    line: '看看枝头的小鸟，认识「鸟」字吧！',
    lockedLine: '这一关还没开放，先认识「鸟」字吧！',
    ariaLabel: '看看小鸟，认识鸟字',
  },
  // 玩：喂小鸟吃虫子——点一点树叶上的小虫子，喂给枝头的小鸟，跟着读一遍「鸟」
  play: {
    line: '点一点小虫子，喂给小鸟吃',
    speech: '小鸟肚子饿啦！点一点树叶上的小虫子，喂给枝头的小鸟，跟着读一遍“鸟”。',
    goal: 3,
    doneSpeech: '小鸟吃饱啦！这就是小鸟的“鸟”。',
  },
  // 认：先看一遍「鸟」的笔顺，再把「小鸟站枝头」拆开的字拖回原位
  learn: {
    line: '看一遍「鸟」怎么写',
    speech: '鸟，小鸟的鸟。先写一撇，再写横折钩，然后写一点，接着写竖折折钩，最后写一横，就像一只圆滚滚的小鸟。',
    sentence: '小鸟站枝头',
    doneSpeech: '小鸟站枝头！拼好啦！',
    words: [{ text: '小鸟' }, { text: '飞鸟' }],
    shape: {
      groups: [[0, 1, 2], [3, 4]],
      tip: '圆圆的身体，长着一张小嘴',
      parts: [{ text: '鸟', name: '圆滚滚的小鸟' }],
    },
  },
  // 练：听音找字 → 看枝头的小鸟找字 → 看圆滚滚的字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：小鸟的「鸟」',
        speech: '听一听：小鸟的“鸟”字。请把它找出来。',
        distractors: ['乌', '马', '鸡', '鸭'],
      },
      {
        kind: 'picture',
        line: '看图找字：枝头的小鸟',
        speech: '这是枝头蹦蹦跳跳的小鸟。请找出“鸟”字。',
        distractors: ['虫', '鱼', '兔', '羊'],
      },
      {
        kind: 'shape',
        line: '看字形找字：圆滚滚的小鸟',
        speech: '看字形：一只圆滚滚、长着小嘴的小鸟。哪个是“鸟”字？',
        distractors: ['乌', '马', '鹅', '鸡'],
      },
    ],
  },
  // 写：五笔描红，先撇，再横折钩，然后点，接着竖折折钩，最后横
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住小鸟的“鸟”：先写一撇，再写横折钩，然后写一点，接着写竖折折钩，最后写一横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「鸟」写出来了',
    strokeNames: ['撇', '横折钩', '点', '竖折折钩', '横'],
  },
  // 说：鸟 → 小鸟 → 小鸟站枝头
  speak: {
    speech: '请说 鸟。',
    levels: [
      {
        kind: 'char',
        text: '鸟',
        pinyin: 'niǎo',
        line: '请说 鸟',
        speech: '请说 鸟。',
        accept: ['乌'],
      },
      {
        kind: 'word',
        text: '小鸟',
        pinyin: 'xiǎo niǎo',
        line: '请说 小鸟',
        speech: '请说 小鸟。',
      },
      {
        kind: 'sentence',
        text: '小鸟站枝头',
        pinyin: 'xiǎo niǎo zhàn zhī tóu',
        line: '请说 小鸟站枝头',
        speech: '请说 小鸟站枝头。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「鸟」！会读「小鸟」',
    speech: '太棒了！你已经认识小鸟的“鸟”字，还会读小鸟啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
