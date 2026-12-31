import type { LessonContent } from '@/content/types'

export const boyContent = {
  id: 'boy',
  char: '男',
  pinyin: 'nán',
  map: {
    line: '认识「男」字吧！',
    lockedLine: '这一关还没开放，先认识「男」字吧！',
    ariaLabel: '认识男字',
  },
  // 玩：点一点散在草地上的小皮球，弹到小弟弟手里，每拍一下听一遍「男」
  play: {
    line: '陪小弟弟拍皮球',
    speech: '小弟弟来拍皮球啦！点一点旁边的小皮球，弹到他手里，跟着读一遍“男”。',
    goal: 3,
    doneSpeech: '三个皮球都拍到啦！这就是男孩的“男”。',
  },
  // 认：先看一遍「男」的笔顺，再把「男孩在拍皮球」拆开的字拖回原位
  learn: {
    line: '看一遍「男」怎么写',
    speech: '男，男孩的男。上面是田，下面是力。',
    sentence: '男孩在拍皮球',
    doneSpeech: '男孩在拍皮球！拼好啦！',
    words: [{ text: '男孩' }, { text: '男生' }],
    shape: {
      groups: [[0, 1, 2, 3, 4], [5, 6]],
      tip: '田 + 力 = 男',
      parts: [
        { text: '田', name: '田' },
        { text: '力', name: '力' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：男孩的「男」',
        speech: '听一听：男孩的“男”字。请把它找出来。',
        // 近音干扰：听辨读音之后还要看字形，才找得到田加力的“男”
        distractors: ['南', '难', '蓝', '另'],
      },
      {
        kind: 'picture',
        line: '看图找字：小男孩',
        speech: '这是一个小男孩。请找出男孩的“男”字。',
        // 不用“孩”“子”等词语里的字做干扰项，避免图片语义把孩子带到错误答案
        distractors: ['女', '日', '月', '山'],
      },
      {
        kind: 'shape',
        line: '看字形找字：田 + 力',
        speech: '看字形：上面是“田”，下面是“力”。哪个是男孩的“男”字？',
        distractors: ['田', '力', '为', '另'],
      },
    ],
  },
  // 写：按笔顺描红，感受上「田」下「力」的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住男孩的“男”：上面是田，下面是力。按住红点，跟着笔顺写一写吧。',
    doneLine: '「男」写出来了',
    strokeNames: ['竖', '横折', '横', '竖', '横', '横折钩', '撇'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 男。',
    levels: [
      {
        kind: 'char',
        text: '男',
        pinyin: 'nán',
        line: '请说 男',
        speech: '请说 男。',
        accept: ['南', '难', '蓝'],
      },
      {
        kind: 'word',
        text: '男孩',
        pinyin: 'nán hái',
        line: '请说 男孩',
        speech: '请说 男孩。',
        accept: ['南孩'],
      },
      {
        kind: 'sentence',
        text: '男孩在拍皮球。',
        pinyin: 'nán hái zài pāi pí qiú',
        line: '请说 男孩在拍皮球',
        speech: '请说 男孩在拍皮球。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「男」！会读「男孩」',
    speech: '太棒了！你已经认识了男孩的“男”字，还会读男孩啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
