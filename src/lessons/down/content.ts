import type { LessonContent } from '@/content/types'

export const downContent = {
  id: 'down',
  char: '下',
  pinyin: 'xià',
  map: {
    line: '小雨滴往下落，认识「下」字吧！',
    lockedLine: '这一关还没开放，先认识「下」字吧！',
    ariaLabel: '小雨滴往下落，认识下字',
  },
  // 玩：点云朵放雨滴，三滴小雨滴依次落进地面水坑
  play: {
    line: '点云朵，让雨滴落下来',
    speech: '小雨滴挂在云朵上，想落到地面的水坑里。点一点云朵，帮小雨滴往下落吧！',
    goal: 3,
    doneSpeech: '小雨滴都落下来啦！这就是上下的下。',
  },
  // 认：看一遍「下」的笔顺，再把「小雨滴往下落」拆开的字拖回原位
  learn: {
    line: '看一遍「下」怎么写',
    speech: '下，上下的下。先写一横，中间一竖，右边再点一个点。',
    sentence: '小雨滴往下落',
    doneSpeech: '小雨滴往下落！拼好啦！',
    words: [{ text: '下雨' }, { text: '下面' }],
    shape: {
      groups: [[0], [1], [2]],
      tip: '一横、一竖、一个点，竖在中间点在右',
      parts: [
        { text: '一', name: '横' },
        { text: '丨', name: '竖' },
        { text: '丶', name: '点' },
      ],
    },
  },
  // 练：雨滴主题三题——听读音、看雨滴落下来、看字形（一横一竖一点）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：上下的「下」',
        speech: '听一听：上下的“下”字。请把它找出来。',
        distractors: ['上', '不', '丁', '卜'],
      },
      {
        kind: 'picture',
        line: '看图找字：雨滴落下来',
        speech: '小雨滴从云朵上落下来啦。请找出“下”字。',
        distractors: ['山', '日', '月', '石'],
      },
      {
        kind: 'shape',
        line: '看字形找字：一横一竖一点',
        speech: '看字形：一横、一竖、右边一个点。哪个是“下”字？',
        distractors: ['上', '不', '木', '丁'],
      },
    ],
  },
  // 写：按笔顺描「下」三笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住上下的“下”：先写一横，中间写一竖，右边再点一个点。按住红点，跟着笔顺写一写吧。',
    doneLine: '「下」写出来了',
    strokeNames: ['横', '竖', '点'],
  },
  // 说：下 → 下雨 → 小雨滴往下落
  speak: {
    speech: '请说 下。',
    levels: [
      {
        kind: 'char',
        text: '下',
        pinyin: 'xià',
        line: '请说 下',
        speech: '请说 下。',
        accept: ['夏', '吓'],
      },
      {
        kind: 'word',
        text: '下雨',
        pinyin: 'xià yǔ',
        line: '请说 下雨',
        speech: '请说 下雨。',
        accept: ['夏语'],
      },
      {
        kind: 'sentence',
        text: '小雨滴往下落。',
        pinyin: 'xiǎo yǔ dī wǎng xià luò',
        line: '请说 小雨滴往下落',
        speech: '请说 小雨滴往下落。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「下」！会读「下雨」',
    speech: '太棒了！你已经认识上下的“下”字，还会读下雨啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
