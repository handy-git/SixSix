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
  play: {
    line: '找到所有的苹果吧！',
    speech: '找到所有的苹果吧！',
    apples: 3,
  },
  learn: {
    line: '这是：苹果',
    speech: '苹，苹果的苹。这是苹果。',
    words: [{ text: '苹果' }],
  },
  practice: {
    line: '请选择苹果的“苹”字',
    speech: '请选出苹果的“苹”字',
    rounds: 3,
    perRound: 4,
    // 干扰项不使用“果”等苹果词语中的字，避免图片语义把孩子带到错误答案。
    distractors: ['日', '月', '石'],
  },
  write: {
    line: '按住红点，沿着浅色的笔画写一写',
    doneLine: '「苹」写出来了',
    strokeNames: ['横', '竖', '竖', '横', '点', '撇', '横', '竖'],
  },
  speak: {
    line: '大声读一读：苹果',
    speech: '苹果',
    pinyin: 'píng guǒ',
    successLine: '读得真好！',
  },
  result: {
    line: '你已经认识了 苹果！',
    speech: '太棒了！你已经认识了苹果！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
