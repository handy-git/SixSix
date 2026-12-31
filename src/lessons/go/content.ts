import type { LessonContent } from '@/content/types'

export const goContent = {
  id: 'go',
  char: '去',
  pinyin: 'qù',
  map: {
    line: '收拾小背包，认识「去」字吧！',
    lockedLine: '这一关还没开放，先认识「去」字吧！',
    ariaLabel: '收拾小背包，认识去字',
  },
  // 玩：把散落在地上的小物件收进小背包，准备出门去公园
  play: {
    line: '把小物件收进背包「去」公园',
    speech: '小狐狸要去公园玩啦！点一点地上的小物件，把它收进小背包，跟着读一遍“去”。',
    goal: 3,
    doneSpeech: '三样东西都收好啦，咱们一起去公园！这就是出去的“去”。',
  },
  // 认：先看一遍「去」的笔顺，再把「我去公园玩」拆开的字拖回原位
  learn: {
    line: '看一遍「去」怎么写',
    speech: '去，出去的去。上面是土，下面是厶。',
    sentence: '我去公园玩',
    doneSpeech: '我去公园玩！拼好啦！',
    words: [{ text: '出去' }, { text: '回去' }],
    shape: {
      groups: [[0, 1, 2], [3, 4]],
      tip: '土 + 厶 = 去',
      parts: [
        { text: '土', name: '土' },
        { text: '厶', name: '厶' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：出去的「去」',
        speech: '听一听：出去的“去”字。请把它找出来。',
        // 近音干扰：听辨读音之后还要看字形，才找得到土加厶的“去”
        distractors: ['取', '曲', '七', '足'],
      },
      {
        kind: 'picture',
        line: '看图找字：出门去公园',
        speech: '小狐狸背着小背包，出门去公园玩。请找出出去的“去”字。',
        // 不用“包”“园”等场景词语里的字做干扰项，避免图片语义把孩子带到错误答案
        distractors: ['土', '云', '山', '口'],
      },
      {
        kind: 'shape',
        line: '看字形找字：土 + 厶',
        speech: '看字形：上面是“土”，下面是“厶”。哪个是出去的“去”字？',
        distractors: ['土', '云', '支', '吉'],
      },
    ],
  },
  // 写：按笔顺描红，感受上「土」下「厶」的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住出去的“去”：先写一横，再写一竖，然后一横，接着撇折，最后写一点。按住红点，跟着笔顺写一写吧。',
    doneLine: '「去」写出来了',
    strokeNames: ['横', '竖', '横', '撇折', '点'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 去。',
    levels: [
      {
        kind: 'char',
        text: '去',
        pinyin: 'qù',
        line: '请说 去',
        speech: '请说 去。',
        accept: ['曲', '取', '七'],
      },
      {
        kind: 'word',
        text: '出去',
        pinyin: 'chū qù',
        line: '请说 出去',
        speech: '请说 出去。',
        accept: ['出曲'],
      },
      {
        kind: 'sentence',
        text: '我去公园玩。',
        pinyin: 'wǒ qù gōng yuán wán',
        line: '请说 我去公园玩',
        speech: '请说 我去公园玩。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「去」！会读「出去」',
    speech: '太棒了！你已经认识了出去的“去”字，还会读出去啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
