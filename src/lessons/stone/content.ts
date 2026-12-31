import type { LessonContent } from '@/content/types'

export const stoneContent = {
  id: 'stone',
  char: '石',
  pinyin: 'shí',
  map: {
    line: '捡小石子，认识「石」字吧！',
    lockedLine: '这一关还没开放，先认识「石」字吧！',
    ariaLabel: '捡小石子，认识石字',
  },
  // 玩：山坡下捡小石头，一颗一颗堆成小石堆
  play: {
    line: '捡石子，堆成小石堆',
    speech: '山坡下有几颗小石头。点一点，把它们捡到一起堆成小石堆，跟着读一遍“石”。',
    goal: 3,
    doneSpeech: '小石堆堆好啦！这就是石头的“石”。',
  },
  // 认：先看一遍「石」的笔顺，再把「捡起小石头」拆开的字拖回原位
  learn: {
    line: '看一遍「石」怎么写',
    speech: '石，石头的石。一横在上面，撇下来，中间一竖，再横折，最后一横。',
    sentence: '捡起小石头',
    doneSpeech: '捡起小石头！拼好啦！',
    words: [{ text: '石头' }, { text: '石子' }],
    shape: {
      groups: [[0, 1], [2, 3, 4]],
      tip: '一横盖在上面，撇下来，下面一个方方的小日子',
      parts: [{ text: '石', name: '一块小石头' }],
    },
  },
  // 练：听音找字 → 看地上的小石头找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：石头的「石」',
        speech: '听一听：石头的“石”字。请把它找出来。',
        distractors: ['右', '占', '古', '可'],
      },
      {
        kind: 'picture',
        line: '看图找字：地上的小石头',
        speech: '这是地上硬硬的小石头。请找出“石”字。',
        distractors: ['山', '水', '土', '日'],
      },
      {
        kind: 'shape',
        line: '看字形找字：一横一撇加一口',
        speech: '看字形：上面一横，撇下来，下面一个方方的小日子。哪个是“石”字？',
        distractors: ['右', '古', '占', '可'],
      },
    ],
  },
  // 写：五笔描红，先横，再撇，接着竖，然后横折，最后一横
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住石头的“石”：先写上面一横，再写左边一撇，接着写中间一竖，然后横折，最后写下面一横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「石」写出来了',
    strokeNames: ['横', '撇', '竖', '横折', '横'],
  },
  // 说：石 → 石头 → 捡起小石头
  speak: {
    speech: '请说 石。',
    levels: [
      {
        kind: 'char',
        text: '石',
        pinyin: 'shí',
        line: '请说 石',
        speech: '请说 石。',
        accept: ['十', '时', '实'],
      },
      {
        kind: 'word',
        text: '石头',
        pinyin: 'shí tou',
        line: '请说 石头',
        speech: '请说 石头。',
      },
      {
        kind: 'sentence',
        text: '捡起小石头',
        pinyin: 'jiǎn qǐ xiǎo shí tou',
        line: '请说 捡起小石头',
        speech: '请说 捡起小石头。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「石」！会读「石头」',
    speech: '太棒了！你已经认识石头的“石”字，还会读石头啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
