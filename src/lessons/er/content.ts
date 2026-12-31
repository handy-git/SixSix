import type { LessonContent } from '@/content/types'

export const erContent = {
  id: 'er',
  char: '儿',
  pinyin: 'ér',
  map: {
    line: '和小朋友一起，认识「儿」字吧！',
    lockedLine: '这一关还没开放，先认识「儿」字吧！',
    ariaLabel: '儿童节，认识儿字',
  },
  // 玩：儿童节派对——点一点小彩旗，让它飘起来，反复磨耳朵
  play: {
    line: '点一点小彩旗，过儿童节',
    speech: '儿童节到啦，小朋友们真开心！点一点小彩旗，跟着读一遍“儿”。',
    goal: 3,
    doneSpeech: '彩旗都飘起来啦！这就是儿童的“儿”。',
  },
  // 认：先看一遍「儿」的笔顺，再把「儿童节真快乐」拆开的字拖回原位
  learn: {
    line: '看一遍「儿」怎么写',
    speech: '儿，儿童的儿。先写一撇，再写竖弯钩。',
    sentence: '儿童节真快乐',
    doneSpeech: '儿童节真快乐！拼好啦！',
    words: [{ text: '儿童' }, { text: '儿子' }],
    shape: {
      groups: [[0], [1]],
      tip: '撇 + 竖弯钩 = 儿',
      parts: [
        { text: '丿', name: '撇' },
        { text: '乚', name: '竖弯钩' },
      ],
    },
  },
  // 练：听音找字 → 看图找字 → 看字形找字（撇 + 竖弯钩 = ？）
  practice: {
    perRound: 4,
    tasks: [
      {
        kind: 'listen',
        line: '听音找字：儿童的「儿」',
        speech: '听一听：儿童的“儿”字。请把它找出来。',
        distractors: ['人', '八', '几', '刀'],
      },
      {
        kind: 'picture',
        line: '看图找字：快乐的小朋友',
        speech: '这是快乐的小朋友。请找出儿童的“儿”字。',
        distractors: ['山', '日', '月', '田'],
      },
      {
        kind: 'shape',
        line: '看字形找字：撇 + 竖弯钩',
        speech: '看字形：左边一撇，右边竖弯钩。哪个是“儿”字？',
        distractors: ['人', '八', '几', '刀'],
      },
    ],
  },
  // 写：按笔顺描「儿」两笔：撇、竖弯钩
  write: {
    line: '按住红点，跟着笔顺写一写',
    speech: '记住儿童的“儿”：先写一撇，再写竖弯钩。按住红点，跟着笔顺写一写吧。',
    doneLine: '「儿」写出来了',
    strokeNames: ['撇', '竖弯钩'],
  },
  // 说：单字 → 词语 → 短句
  speak: {
    speech: '请说 儿。',
    levels: [
      {
        kind: 'char',
        text: '儿',
        pinyin: 'ér',
        line: '请说 儿',
        speech: '请说 儿。',
        accept: ['二', '耳', '而'],
      },
      {
        kind: 'word',
        text: '儿童',
        pinyin: 'ér tóng',
        line: '请说 儿童',
        speech: '请说 儿童。',
        accept: ['二童'],
      },
      {
        kind: 'sentence',
        text: '儿童节真快乐。',
        pinyin: 'ér tóng jié zhēn kuài lè',
        line: '请说 儿童节真快乐',
        speech: '请说 儿童节真快乐。',
      },
    ],
    successLine: '都读对啦！',
  },
  result: {
    line: '你已经认识了「儿」！会读「儿童」',
    speech: '太棒了！你已经认识了儿童的“儿”字，还会读儿童啦！',
  },
  stages: ['play', 'learn', 'practice', 'write', 'speak', 'result'],
} satisfies LessonContent
