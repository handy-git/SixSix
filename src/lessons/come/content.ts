import type { LessonContent } from '@/content/types'

export const comeContent = {
  id: 'come',
  char: '来',
  pinyin: 'lái',
  map: {
    line: '迎接小客人，认识「来」字吧！',
    lockedLine: '这一关还没开放，先认识「来」字吧！',
    ariaLabel: '迎接小客人，认识来字',
  },
  // 玩：点门檐下的小风铃，风铃一摇，院墙后探出一位小客人
  play: {
    line: '点点风铃，迎接小客人',
    speech: '叮咚，小客人来啦！点一点门檐下的小风铃，跟我读一遍“来”。',
    goal: 3,
    doneSpeech: '小客人都来啦！这就是走来的“来”。',
  },
  // 认：看一遍「来」的笔顺，再把「客人来我家」拆开的字拖回原位
  learn: {
    line: '看一遍「来」怎么写',
    speech: '来，走来的来。上面一横，两点一撇，中间一横一竖，下面一撇一捺张开脚。',
    sentence: '客人来我家',
    doneSpeech: '客人来我家！拼好啦！',
    words: [{ text: '走来' }, { text: '过来' }],
    shape: {
      groups: [[0, 1, 2], [3, 4], [5, 6]],
      tip: '一横在上，撇捺在下，中间一竖把字串起来',
      parts: [{ text: '来', name: '走来的来' }],
    },
  },
  // 练：听音找字 → 看小客人走来找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：走来的「来」',
        speech: '听一听：走来的“来”字。请把它找出来。',
        distractors: ['木', '本', '未', '米'],
      },
      {
        kind: 'picture',
        line: '看图找字：小客人走来啦',
        speech: '小客人沿着小路走来啦。请找出“来”字。',
        distractors: ['水', '火', '日', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：一横在上撇捺在下',
        speech: '看字形：上面一横，下面撇捺张开脚，中间一竖串起来。哪个是“来”字？',
        distractors: ['木', '半', '未', '米'],
      },
    ],
  },
  // 写：七笔描红，横、点、撇、横、竖、撇、捺
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住走来的“来”：先写上面一横，再写点和撇，接着一横一竖，最后撇和捺张开脚。按住红点，跟着笔顺写一写吧。',
    doneLine: '「来」写出来了',
    strokeNames: ['横', '点', '撇', '横', '竖', '撇', '捺'],
  },
  // 说：来 → 走来 → 客人来我家
  speak: {
    speech: '请说 来。',
    levels: [
      {
        kind: 'char',
        text: '来',
        pinyin: 'lái',
        line: '请说 来',
        speech: '请说 来。',
        accept: ['蓝', '兰', '莱'],
      },
      {
        kind: 'word',
        text: '走来',
        pinyin: 'zǒu lái',
        line: '请说 走来',
        speech: '请说 走来。',
      },
      {
        kind: 'sentence',
        text: '客人来我家',
        pinyin: 'kè rén lái wǒ jiā',
        line: '请说 客人来我家',
        speech: '请说 客人来我家。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「来」！会读「走来」',
    speech: '太棒了！你已经认识走来的“来”字，还会读走来啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
