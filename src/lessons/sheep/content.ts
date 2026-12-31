import type { LessonContent } from '@/content/types'

export const sheepContent = {
  id: 'sheep',
  char: '羊',
  pinyin: 'yáng',
  map: {
    line: '给小羊剪羊毛，认识「羊」字吧！',
    lockedLine: '这一关还没开放，先认识「羊」字吧！',
    ariaLabel: '给小羊剪羊毛，认识羊字',
  },
  // 玩：给绵羊剪羊毛，点一点背上的毛团，剪下一团落进篮子
  play: {
    line: '给小羊剪羊毛',
    speech: '小羊的毛长长啦！点一点背上的毛团，把羊毛剪下来，跟着读一遍“羊”。',
    goal: 3,
    doneSpeech: '三团羊毛都剪下来啦！这就是绵羊的“羊”。',
  },
  // 认：先看一遍「羊」的笔顺，再把「小羊爱吃青草」拆开的字拖回原位
  learn: {
    line: '看一遍「羊」怎么写',
    speech: '羊，小羊的羊。上面两点一撇，下面三横一竖，像小羊的角和身子。',
    sentence: '小羊爱吃青草',
    doneSpeech: '小羊爱吃青草！拼好啦！',
    words: [{ text: '小羊' }, { text: '山羊' }],
    shape: {
      groups: [[0, 1], [2, 3, 4], [5]],
      tip: '羊字头 + 三横一竖 = 羊',
      parts: [
        { text: '丷', name: '羊字头', radical: true },
        { text: '三横一竖', name: '羊身子' },
      ],
    },
  },
  // 练：听音找字 → 看小羊找字 → 看字形找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：小羊的「羊」',
        speech: '听一听：小羊的“羊”字。请把它找出来。',
        // 音近：洋、样；形近：美、善
        distractors: ['洋', '样', '美', '善'],
      },
      {
        kind: 'picture',
        line: '看图找字：毛茸茸的小羊',
        speech: '这是毛茸茸的小羊。请找出“羊”字。',
        distractors: ['牛', '马', '日', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：羊字头 + 三横一竖',
        speech: '看字形：上面两点一撇，下面三横一竖。哪个是“羊”字？',
        distractors: ['美', '善', '样', '牛'],
      },
    ],
  },
  // 写：六笔描红，先点撇，再三横，最后中间一竖
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住小羊的“羊”：先写点和撇，再写三横，最后中间一竖。按住红点，跟着笔顺写一写吧。',
    doneLine: '「羊」写出来了',
    strokeNames: ['点', '撇', '横', '横', '横', '竖'],
  },
  // 说：羊 → 小羊 → 小羊爱吃青草
  speak: {
    speech: '请说 羊。',
    levels: [
      {
        kind: 'char',
        text: '羊',
        pinyin: 'yáng',
        line: '请说 羊',
        speech: '请说 羊。',
        accept: ['阳', '洋', '样', '扬'],
      },
      {
        kind: 'word',
        text: '小羊',
        pinyin: 'xiǎo yáng',
        line: '请说 小羊',
        speech: '请说 小羊。',
        accept: ['小阳', '小山'],
      },
      {
        kind: 'sentence',
        text: '小羊爱吃青草。',
        pinyin: 'xiǎo yáng ài chī qīng cǎo',
        line: '请说 小羊爱吃青草',
        speech: '请说 小羊爱吃青草。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「羊」！会读「小羊」',
    speech: '太棒了！你已经认识了小羊的“羊”字，还会读小羊啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
