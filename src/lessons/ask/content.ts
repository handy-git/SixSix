import type { LessonContent } from '@/content/types'

export const askContent = {
  id: 'ask',
  char: '问',
  pinyin: 'wèn',
  map: {
    line: '学着问好问题，认识「问」字吧！',
    lockedLine: '这一关还没开放，先认识「问」字吧！',
    ariaLabel: '小问号提问，认识问字',
  },
  // 玩：点一点挂在绳子上的小问号卡片，把它们一个个叫醒
  play: {
    line: '点一点小问号卡片',
    speech: '小狐狸带来三个小问号卡片！点一点，把它们一个个叫醒，跟着读一遍提问的「问」。',
    goal: 3,
    doneSpeech: '三个小问号都醒啦！它们都是提问的问。',
  },
  // 认：先看一遍「问」的笔顺，再把「你问我答」拆开的字拖回原位
  learn: {
    line: '看一遍「问」怎么写',
    speech: '问，问题的问。外面是门字框，里面一个口。',
    sentence: '你问我答',
    doneSpeech: '你问我答！拼好啦！',
    words: [{ text: '问题' }, { text: '问好' }],
    shape: {
      groups: [[0, 1, 2], [3, 4, 5]],
      tip: '门 + 口 = 问',
      parts: [
        { text: '门', name: '门字框', radical: true },
        { text: '口', name: '口' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字（门 + 口）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：问题的「问」',
        speech: '听一听：问题的“问”字。请把它找出来。',
        // 近音干扰：听读音后还要看字形，才找得到门字框里藏口的“问”
        distractors: ['闻', '间', '闪', '闲'],
      },
      {
        kind: 'picture',
        line: '看图找字：小问号',
        speech: '这是一个小问号。请找出提问的“问”字。',
        distractors: ['日', '月', '山', '石'],
      },
      {
        kind: 'shape',
        line: '看字形找字：门 + 口',
        speech: '看字形：外面是门字框，里面一个口。哪个是“问”字？',
        distractors: ['闻', '间', '门', '口'],
      },
    ],
  },
  // 写：按笔顺描「问」六笔，感受外「门」内「口」的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住问题的“问”：外面是门字框，里面一个口。按住红点，跟着笔顺写一写吧。',
    doneLine: '「问」写出来了',
    strokeNames: ['点', '竖', '横折钩', '竖', '横折', '横'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 问。',
    levels: [
      {
        kind: 'char',
        text: '问',
        pinyin: 'wèn',
        line: '请说 问',
        speech: '请说 问。',
        accept: ['闻', '稳', '文', '温'],
      },
      {
        kind: 'word',
        text: '问题',
        pinyin: 'wèn tí',
        line: '请说 问题',
        speech: '请说 问题。',
        accept: ['闻题'],
      },
      {
        kind: 'sentence',
        text: '你问我答。',
        pinyin: 'nǐ wèn wǒ dá',
        line: '请说 你问我答',
        speech: '请说 你问我答。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「问」！会说「问题」',
    speech: '太棒了！你已经认识了提问的“问”字，还会读问题啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
