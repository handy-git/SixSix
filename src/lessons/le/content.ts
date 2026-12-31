import type { LessonContent } from '@/content/types'

export const leContent = {
  id: 'le',
  char: '了',
  pinyin: 'le',
  map: {
    line: '看看小事做完了，认识「了」字吧！',
    lockedLine: '这一关还没开放，先认识「了」字吧！',
    ariaLabel: '事情做完了，认识了字',
  },
  // 玩：三件小事做完啦——积木搭好、花儿开了、饭做好，点一点小图标把它们做完
  play: {
    line: '点一点，小事做完了',
    speech: '小院子里有三件小事还没做完呢！点一点小图标，把它们一件一件做完吧。',
    goal: 3,
    doneSpeech: '小事都做完啦！这就是“好了”的“了”。',
  },
  // 认：看一遍「了」的笔顺，再把「花儿开了」拆开的字拖回原位
  learn: {
    line: '看一遍「了」怎么写',
    speech: '了，好了的了。先写横撇，再写竖钩，一笔一笔把事情做完。',
    sentence: '花儿开了',
    doneSpeech: '花儿开了！拼好啦！',
    words: [{ text: '好了' }, { text: '来了' }],
    shape: {
      groups: [[0], [1]],
      tip: '横撇带头，竖钩跟上',
      parts: [
        { text: '横撇', name: '横撇' },
        { text: '竖钩', name: '竖钩' },
      ],
    },
    meaning: '事情做完了、变化了',
  },
  // 练：听音找字 → 看开了的花儿找字 → 看横撇加竖钩找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：好了的「了」',
        speech: '听一听：好了的“了”字。请把它找出来。',
        distractors: ['子', '乃', '刀', '人'],
      },
      {
        kind: 'picture',
        line: '看图找字：花儿开了',
        speech: '花儿开啦。请找出“了”字。',
        distractors: ['花', '草', '树', '鸟'],
      },
      {
        kind: 'shape',
        line: '看字形找字：横撇加竖钩',
        speech: '看字形：横撇带头，竖钩跟上。哪个是“了”字？',
        distractors: ['子', '乃', '刀', '月'],
      },
    ],
  },
  // 写：两笔描红，横撇、竖钩
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住好了的“了”：先写横撇，再写竖钩。按住红点，跟着笔顺写一写吧。',
    doneLine: '「了」写出来了',
    strokeNames: ['横撇', '竖钩'],
  },
  // 说：了 → 好了 → 花儿开了
  speak: {
    speech: '请说 了。',
    levels: [
      {
        kind: 'char',
        text: '了',
        pinyin: 'le',
        line: '请说 了',
        speech: '请说 了。',
      },
      {
        kind: 'word',
        text: '好了',
        pinyin: 'hǎo le',
        line: '请说 好了',
        speech: '请说 好了。',
      },
      {
        kind: 'sentence',
        text: '花儿开了',
        pinyin: 'huā ér kāi le',
        line: '请说 花儿开了',
        speech: '请说 花儿开了。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「了」！会说「好了」',
    speech: '太棒了！你已经认识好了的“了”字，还会说好了啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
