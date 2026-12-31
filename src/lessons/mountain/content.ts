import type { LessonContent } from '@/content/types'

export const mountainContent = {
  id: 'mountain',
  char: '山',
  pinyin: 'shān',
  map: {
    line: '爬上小山，认识「山」字吧！',
    lockedLine: '这一关还没开放，先认识「山」字吧！',
    ariaLabel: '爬上小山，认识山字',
  },
  // 玩：小狐狸爬山，点亮三层小脚印，每上一步听一遍「山」
  play: {
    line: '小狐狸爬山，点亮小脚印',
    speech: '小狐狸要爬小山啦！点亮山上的小脚印，跟着读一遍“山”。',
    goal: 3,
    doneSpeech: '小狐狸爬到山顶啦！这就是大山的“山”。',
  },
  // 认：看一遍「山」的笔顺，再把「小鸟飞上山」拆开的字拖回原位
  learn: {
    line: '看一遍「山」怎么写',
    speech: '山，大山的山。中间一竖高高立，左右两座小山连起来。',
    sentence: '小鸟飞上山',
    doneSpeech: '小鸟飞上山！拼好啦！',
    words: [{ text: '大山' }, { text: '爬山' }],
    shape: {
      groups: [[0], [1], [2]],
      tip: '中间高，两边低，三座小山峰连起来',
      parts: [{ text: '山', name: '三座小山峰' }],
    },
  },
  // 练：听音找字 → 看高山找字 → 看三座山峰找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：大山的「山」',
        speech: '听一听：大山的“山”字。请把它找出来。',
        distractors: ['三', '出', '土', '川'],
      },
      {
        kind: 'picture',
        line: '看图找字：高高的大山',
        speech: '这是高高的大山。请找出“山”字。',
        distractors: ['水', '石', '日', '月'],
      },
      {
        kind: 'shape',
        line: '看字形找字：三座小山峰',
        speech: '看字形：中间高，两边低，三座小山峰连在一起。哪个是“山”字？',
        distractors: ['川', '三', '出', '土'],
      },
    ],
  },
  // 写：三笔描红，先中间高竖，再左边竖折，最后右边竖
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住大山的“山”：先写中间高高的竖，再写左边竖折，最后写右边竖。按住红点，跟着笔顺写一写吧。',
    doneLine: '「山」写出来了',
    strokeNames: ['竖', '竖折', '竖'],
  },
  // 说：山 → 大山 → 小鸟飞上山
  speak: {
    speech: '请说 山。',
    levels: [
      {
        kind: 'char',
        text: '山',
        pinyin: 'shān',
        line: '请说 山',
        speech: '请说 山。',
        accept: ['三', '衫', '珊'],
      },
      {
        kind: 'word',
        text: '大山',
        pinyin: 'dà shān',
        line: '请说 大山',
        speech: '请说 大山。',
      },
      {
        kind: 'sentence',
        text: '小鸟飞上山',
        pinyin: 'xiǎo niǎo fēi shàng shān',
        line: '请说 小鸟飞上山',
        speech: '请说 小鸟飞上山。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「山」！会读「大山」',
    speech: '太棒了！你已经认识大山的“山”字，还会读大山啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
