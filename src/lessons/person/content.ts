import type { LessonContent } from '@/content/types'

export const personContent = {
  id: 'person',
  char: '人',
  pinyin: 'rén',
  map: {
    line: '一家人手拉手，认识「人」字吧！',
    lockedLine: '这一关还没开放，先认识「人」字吧！',
    ariaLabel: '一家人手拉手，认识人字',
  },
  // 玩：把散在草地上的小人儿依次牵进队伍，排好一队手拉手
  play: {
    line: '牵起小人儿的手，排排队',
    speech: '一家人手拉手，真开心！把一个一个小人儿牵到队伍里，跟着读一遍“人”。',
    goal: 3,
    doneSpeech: '一家人都排好队啦！这就是大人、家人的“人”。',
  },
  // 认：先看一遍「人」的笔顺，再把「一家人手拉手」拆开的字拖回原位
  learn: {
    line: '看一遍「人」怎么写',
    speech: '人，大人的人。先写一撇向左下，再写一捺向右下，撇捺张开像两条腿。',
    sentence: '一家人手拉手',
    doneSpeech: '一家人手拉手！拼好啦！',
    words: [{ text: '家人' }, { text: '大人' }],
    shape: {
      groups: [[0], [1]],
      tip: '一撇一捺，撇捺张开像站着的小人',
      parts: [{ text: '人', name: '站着的小人' }],
    },
  },
  // 练：听音找字 → 看手拉手的一家人找字 → 看撇捺张开找字
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：大人的「人」',
        speech: '听一听：大人的“人”字。请把它找出来。',
        distractors: ['大', '入', '八', '个'],
      },
      {
        kind: 'picture',
        line: '看图找字：手拉手的一家人',
        speech: '一家人排排队、手拉手。请找出“人”字。',
        distractors: ['山', '日', '月', '木'],
      },
      {
        kind: 'shape',
        line: '看字形找字：撇捺张开',
        speech: '看字形：一撇一捺，撇捺张开像两条腿。哪个是“人”字？',
        distractors: ['入', '大', '八', '个'],
      },
    ],
  },
  // 写：两笔描红，先撇后捺
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住大人的“人”：先写一撇，从右上往左下落笔，再写一捺，从左上往右下张开。按住红点，跟着笔顺写一写吧。',
    doneLine: '「人」写出来了',
    strokeNames: ['撇', '捺'],
  },
  // 说：人 → 家人 → 一家人手拉手
  speak: {
    speech: '请说 人。',
    levels: [
      {
        kind: 'char',
        text: '人',
        pinyin: 'rén',
        line: '请说 人',
        speech: '请说 人。',
        accept: ['仁', '认'],
      },
      {
        kind: 'word',
        text: '家人',
        pinyin: 'jiā rén',
        line: '请说 家人',
        speech: '请说 家人。',
        accept: ['加人'],
      },
      {
        kind: 'sentence',
        text: '一家人手拉手。',
        pinyin: 'yī jiā rén shǒu lā shǒu',
        line: '请说 一家人手拉手',
        speech: '请说 一家人手拉手。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「人」！会读「家人」',
    speech: '太棒了！你已经认识大人的“人”字，还会读家人啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
