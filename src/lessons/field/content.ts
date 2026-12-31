import type { LessonContent } from '@/content/types'

export const fieldContent = {
  id: 'field',
  char: '田',
  pinyin: 'tián',
  map: {
    line: '到稻田里，认识「田」字吧！',
    lockedLine: '这一关还没开放，先认识「田」字吧！',
    ariaLabel: '小青蛙的稻田，认识田字',
  },
  // 玩：稻田捉虫——点掉田里三只小害虫，帮小青蛙守住绿油油的稻田
  play: {
    line: '帮小青蛙捉稻田里的虫子',
    speech: '稻田里有三只小害虫。点一点虫子，帮小青蛙把它们捉走吧！',
    goal: 3,
    doneSpeech: '虫子都捉走啦！小青蛙守着绿油油的稻田，这就是田地的田。',
  },
  // 认：先看一遍「田」的笔顺，再把「小青蛙在田里」拆开的字拖回原位
  learn: {
    line: '看一遍「田」怎么写',
    speech: '田，田地的田。外面一个大口框，里面一横一竖，把田分成四小块。',
    sentence: '小青蛙在田里',
    doneSpeech: '小青蛙在田里！拼好啦！',
    words: [{ text: '田地' }, { text: '稻田' }],
    shape: {
      groups: [[0, 1, 4], [2, 3]],
      tip: '大口框里，横竖分开四小块',
      parts: [
        { text: '囗', name: '大口框', radical: true },
        { text: '十', name: '一横一竖' },
      ],
    },
  },
  // 练：田主题三题——听青蛙叫、看稻田、看字形（大口框 + 十字）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听青蛙叫：找出「田」',
        speech: '听，青蛙呱呱叫。请找出「田」字。',
        distractors: ['日', '目', '由', '甲'],
      },
      {
        kind: 'picture',
        line: '看图找字：绿油油的稻田',
        speech: '一片片绿油油的稻田，长着小苗。请找出「田」字。',
        distractors: ['山', '水', '日', '土'],
      },
      {
        kind: 'shape',
        line: '看字形找字：大口框加十字',
        speech: '看字形：外面大口框，里面一横一竖。哪个是「田」字？',
        distractors: ['日', '目', '由', '甲'],
      },
    ],
  },
  // 写：按笔顺描「田」五笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住田地的“田”：先竖，再横折，里面横、竖，最后底下一横。按住红点，跟着笔顺写一写吧。',
    doneLine: '「田」写出来了',
    strokeNames: ['竖', '横折', '横', '竖', '横'],
  },
  // 说：田 → 田地 → 小青蛙在田里
  speak: {
    speech: '请说 田。',
    levels: [
      {
        kind: 'char',
        text: '田',
        pinyin: 'tián',
        line: '请说 田',
        speech: '请说 田。',
        accept: ['填', '甜'],
      },
      {
        kind: 'word',
        text: '田地',
        pinyin: 'tián dì',
        line: '请说 田地',
        speech: '请说 田地。',
        accept: ['甜地'],
      },
      {
        kind: 'sentence',
        text: '小青蛙在田里。',
        pinyin: 'xiǎo qīng wā zài tián lǐ',
        line: '请说 小青蛙在田里',
        speech: '请说 小青蛙在田里。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「田」！',
    speech: '太棒了！你已经认识了田地的田！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
