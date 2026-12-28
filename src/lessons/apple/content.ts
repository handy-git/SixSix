import type { LessonContent } from '@/content/types'

export const appleContent = {
  id: 'apple',
  char: '苹',
  pinyin: 'píng',
  map: {
    line: '采集苹果，认识“苹”字吧！',
    lockedLine: '这一关还没开放，先认识「苹」字吧！',
    ariaLabel: '采集苹果，认识苹字',
  },
  // 玩：点苹果，反复看见并听到「苹」
  play: {
    line: '摘下「苹」字苹果',
    speech: '苹果树上的每个苹果，都藏着一个「苹」字。点一点，把三个苹果都摘下来吧！',
    apples: 3,
    doneSpeech: '三个苹果都摘到啦！它们都是苹果的苹。',
  },
  // 认：拆字形（艹 + 平），讲字义（甜甜的苹果）
  learn: {
    line: '上面是草字头，下面是平',
    speech: '苹，苹果的苹。上面是草字头，下面是平。苹果是红红的、甜甜的水果。',
    words: [{ text: '苹果' }],
    shape: {
      tip: '草字头 + 平 = 苹',
      parts: [
        { text: '艹', name: '草字头', radical: true },
        { text: '平', name: '平' },
      ],
    },
    meaning: '红红的、甜甜的水果',
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：苹果的「苹」',
        speech: '听一听：苹果的“苹”字。请把它找出来。',
        // 近音字干扰：听辨读音之后还要看字形，才找得到草字头的“苹”
        distractors: ['平', '评', '萍', '瓶'],
      },
      {
        kind: 'picture',
        line: '看图找字：苹果的「苹」',
        speech: '这是苹果。请找出苹果的“苹”字。',
        // 不用“果”等苹果词语里的字做干扰项，避免图片语义把孩子带到错误答案
        distractors: ['日', '月', '石'],
      },
      {
        kind: 'shape',
        line: '看字形找字：艹 + 平',
        speech: '看字形：上面是草字头“艹”，下面是“平”。哪个是苹果的“苹”字？',
        distractors: ['平', '花', '草'],
      },
    ],
  },
  // 写：按笔顺描红，感受上「艹」下「平」的结构
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '上面是草字头，下面是平。按住红点，跟着笔顺写一写吧。',
    doneLine: '「苹」写出来了',
    strokeNames: ['横', '竖', '竖', '横', '点', '撇', '横', '竖'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '先读单字，再读词语，最后读一句完整的话。',
    levels: [
      {
        kind: 'char',
        text: '苹',
        pinyin: 'píng',
        line: '读单字：苹',
        speech: '先读单字：苹。',
        accept: ['平', '评', '凭', '瓶', '萍'],
      },
      {
        kind: 'word',
        text: '苹果',
        pinyin: 'píng guǒ',
        line: '读词语：苹果',
        speech: '接着读词语：苹果。',
        accept: ['平果', '瓶果'],
      },
      {
        kind: 'sentence',
        text: '苹果红红的，甜甜的。',
        line: '读句子：苹果红红的，甜甜的',
        speech: '最后读一句完整的话：苹果红红的，甜甜的。',
      },
    ],
    successLine: '从单字到词语，再到句子，都读对啦！',
  },
  result: {
    line: '你已经认识了 苹果！',
    speech: '太棒了！你已经认识了苹果！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent