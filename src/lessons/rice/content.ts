import type { LessonContent } from '@/content/types'

export const riceContent = {
  id: 'rice',
  char: '米',
  pinyin: 'mǐ',
  map: {
    line: '认识大米的「米」字吧！',
    lockedLine: '这一关还没开放，先认识「米」字吧！',
    ariaLabel: '认识大米的米字',
  },
  // 玩：小鸡啄米，每啄一粒跟着读一遍「米」
  play: {
    line: '喂小鸡啄小米粒',
    speech: '小鸡肚子饿啦！点一点地上的米粒，喂给小鸡啄一啄，跟着读一遍大米的「米」。',
    goal: 3,
    doneSpeech: '三粒米都啄光啦！它们都是大米的「米」。',
  },
  // 认：先看一遍「米」的笔顺，再把「我爱吃白米饭」拆开的字拖回原位
  learn: {
    line: '看一遍「米」怎么写',
    speech: '米，大米的米。上面一点一撇，中间一横一竖，下面再一撇一捺。',
    sentence: '我爱吃白米饭',
    doneSpeech: '白米饭香喷喷！拼好啦！',
    words: [{ text: '大米' }],
    shape: {
      groups: [[0, 1], [2, 3], [4, 5]],
      tip: '丷 + 十 + 八 = 米',
      parts: [
        { text: '丷', name: '点撇小帽' },
        { text: '十', name: '十字' },
        { text: '八', name: '八字' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：大米的「米」',
        speech: '听一听：大米的“米”字。请把它找出来。',
        // 近音干扰：听辨读音之后还要看字形，才找得到大米的“米”
        distractors: ['迷', '蜜', '密', '眯'],
      },
      {
        kind: 'picture',
        line: '看图找字：大米的「米」',
        speech: '这是白米饭。请找出大米的“米”字。',
        // 不用“饭”“白”等词里的字做干扰项，避免图片语义把孩子带到错误答案
        distractors: ['木', '日', '月', '石'],
      },
      {
        kind: 'shape',
        line: '看字形找字：丷 + 十 + 八',
        speech: '看字形：上面是“丷”，中间是“十”，下面是“八”。哪个是大米的“米”字？',
        distractors: ['木', '禾', '来', '丰'],
      },
    ],
  },
  // 写：按笔顺描红，感受上「丷」中「十」下「八」的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住大米的“米”：先写点和撇，再写横和竖，最后写撇和捺。按住红点，跟着笔顺写一写吧。',
    doneLine: '「米」写出来了',
    strokeNames: ['点', '撇', '横', '竖', '撇', '捺'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 米。',
    levels: [
      {
        kind: 'char',
        text: '米',
        pinyin: 'mǐ',
        line: '请说 米',
        speech: '请说 米。',
        accept: ['迷', '蜜', '密', '眯'],
      },
      {
        kind: 'word',
        text: '大米',
        pinyin: 'dà mǐ',
        line: '请说 大米',
        speech: '请说 大米。',
        accept: ['大迷', '大蜜'],
      },
      {
        kind: 'sentence',
        text: '白米饭香喷喷。',
        pinyin: 'bái mǐ fàn xiāng pēn pēn',
        line: '请说 白米饭香喷喷',
        speech: '请说 白米饭香喷喷。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「米」！会读「大米」',
    speech: '太棒了！你已经认识了大米的“米”字，还会读大米啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
