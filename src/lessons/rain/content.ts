import type { LessonContent } from '@/content/types'

export const rainContent = {
  id: 'rain',
  char: '雨',
  pinyin: 'yǔ',
  map: {
    line: '撑小伞接雨滴，认识「雨」字吧！',
    lockedLine: '这一关还没开放，先认识「雨」字吧！',
    ariaLabel: '撑伞接雨滴，认识雨字',
  },
  // 玩：撑伞接雨滴——点一点从云里落下来的雨滴，接到小狐狸的小伞上
  play: {
    line: '撑小伞接雨滴',
    speech: '哗啦啦，下雨啦！小狐狸撑着小伞，点一点落下来的雨滴，把它们接到小伞上吧！',
    goal: 3,
    doneSpeech: '接了好多雨滴！这就是下雨的雨。',
  },
  // 认：先看一遍「雨」的笔顺，再把「小雨滴答滴答」拆开的字拖回原位
  learn: {
    line: '看一遍「雨」怎么写',
    speech: '雨，下雨的雨。上面一横和横折钩，中间一竖，再写四个点。',
    sentence: '小雨滴答滴答',
    doneSpeech: '小雨滴答滴答！拼好啦！',
    words: [{ text: '雨伞' }, { text: '下雨' }],
    shape: {
      groups: [[0, 1, 2, 3], [4, 5, 6, 7]],
      tip: '横折钩当屋顶，中间一竖当立柱，四个点是落下来的雨滴',
      parts: [
        { text: '冂', name: '横折钩屋顶' },
        { text: '丨', name: '中间立柱' },
        { text: '丶丶丶丶', name: '四个雨滴点' },
      ],
    },
  },
  // 练：雨主题三题——听雨点儿声、看小伞接雨滴、看字形（屋顶加四点）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听雨点儿声：找出「雨」',
        speech: '滴答，雨滴落下来啦。请找出「雨」字。',
        distractors: ['云', '风', '月', '日'],
      },
      {
        kind: 'picture',
        line: '看图找字：小伞接雨滴',
        speech: '小伞下接着落下来的雨滴。请找出「雨」字。',
        distractors: ['伞', '花', '草', '石'],
      },
      {
        kind: 'shape',
        line: '看字形找字：屋顶加四点',
        speech: '看字形：屋顶立柱，下面四个点。哪个是「雨」字？',
        distractors: ['雪', '雷', '水', '永'],
      },
    ],
  },
  // 写：按笔顺描「雨」八笔
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住下雨的“雨”：先写一横，再写竖和横折钩，中间一竖，最后写四个点。按住红点，跟着笔顺写一写吧。',
    doneLine: '「雨」写出来了',
    strokeNames: ['横', '竖', '横折钩', '竖', '点', '点', '点', '点'],
  },
  // 说：雨 → 雨伞 → 小雨滴答滴答
  speak: {
    speech: '请说 雨。',
    levels: [
      {
        kind: 'char',
        text: '雨',
        pinyin: 'yǔ',
        line: '请说 雨',
        speech: '请说 雨。',
        accept: ['鱼', '语', '宇'],
      },
      {
        kind: 'word',
        text: '雨伞',
        pinyin: 'yǔ sǎn',
        line: '请说 雨伞',
        speech: '请说 雨伞。',
        accept: ['语伞'],
      },
      {
        kind: 'sentence',
        text: '小雨滴答滴答。',
        pinyin: 'xiǎo yǔ dī dā dī dā',
        line: '请说 小雨滴答滴答',
        speech: '请说 小雨滴答滴答。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「雨」！',
    speech: '太棒了！你已经认识了下雨的雨！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
