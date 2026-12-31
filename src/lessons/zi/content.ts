import type { LessonContent } from '@/content/types'

export const ziContent = {
  id: 'zi',
  char: '子',
  pinyin: 'zǐ',
  map: {
    line: '小种子发芽啦，认识「子」字吧！',
    lockedLine: '这一关还没开放，先认识「子」字吧！',
    ariaLabel: '小种子发芽，认识子字',
  },
  // 玩：点一点泥土里的小种子，浇水后破土发芽
  play: {
    line: '给种子浇水，看着发芽',
    speech: '小种子躺在泥土里。点一点种子，给它浇水，看着它发芽，跟着读一遍“子”。',
    goal: 3,
    doneSpeech: '三粒小种子都发芽啦！这就是种子、孩子的“子”。',
  },
  // 认：先看一遍「子」的笔顺，再把「小种子发芽了」拆开的字拖回原位
  learn: {
    line: '看一遍「子」怎么写',
    speech: '子，种子的子。先写横撇，再写竖钩，最后写一横。',
    sentence: '小种子发芽了',
    doneSpeech: '小种子发芽了！拼好啦！',
    words: [{ text: '种子' }, { text: '孩子' }],
    shape: {
      groups: [[0, 1], [2]],
      tip: '横撇 + 竖钩 + 一横，像小种子顶出芽',
      parts: [{ text: '子', name: '小种子' }],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：种子的「子」',
        speech: '听一听：种子的“子”字。请把它找出来。',
        // 近音字干扰：听辨读音之后还要看字形，才找得到“子”
        distractors: ['自', '紫', '纸', '籽'],
      },
      {
        kind: 'picture',
        line: '看图找字：小种子',
        speech: '这是一粒小种子。请找出“子”字。',
        // 不用“种”等种子词语里的字做干扰项，避免图片语义把孩子带到错误答案
        distractors: ['日', '月', '山', '木'],
      },
      {
        kind: 'shape',
        line: '看字形找字：横撇加竖钩',
        speech: '看字形：先写横撇，再写竖钩，最后写一横。哪个是种子的“子”字？',
        distractors: ['了', '字', '孔', '予'],
      },
    ],
  },
  // 写：按笔顺描红，感受横撇、竖钩、一横的顺序
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住种子的“子”：先写横撇，再写竖钩，最后写一横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「子」写出来了',
    strokeNames: ['横撇', '竖钩', '横'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 子。',
    levels: [
      {
        kind: 'char',
        text: '子',
        pinyin: 'zǐ',
        line: '请说 子',
        speech: '请说 子。',
        accept: ['自', '紫', '纸', '籽'],
      },
      {
        kind: 'word',
        text: '种子',
        pinyin: 'zhǒng zi',
        line: '请说 种子',
        speech: '请说 种子。',
        accept: ['种籽'],
      },
      {
        kind: 'sentence',
        text: '小种子发芽了。',
        pinyin: 'xiǎo zhǒng zi fā yá le',
        line: '请说 小种子发芽了',
        speech: '请说 小种子发芽了。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「子」！会读「种子」',
    speech: '太棒了！你已经认识种子的“子”字，还会读种子啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
