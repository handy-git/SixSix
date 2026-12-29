import type { VoiceClip } from '@/audio/voice/types'

import fiveChar from './five-char.mp3'
import fiveCorrect from './five-correct.mp3'
import fiveLearnCharDie from './five-learn-char-die.mp3'
import fiveLearnCharFei from './five-learn-char-fei.mp3'
import fiveLearnCharHu from './five-learn-char-hu.mp3'
import fiveLearnCharZhi from './five-learn-char-zhi.mp3'
import fiveLearnFinal from './five-learn-final.mp3'
import fiveLearnIntro from './five-learn-intro.mp3'
import fiveLearnSentence from './five-learn-sentence.mp3'
import fivePlayDone from './five-play-done.mp3'
import fivePlaySpeech from './five-play-speech.mp3'
import fivePracticeListen from './five-practice-listen.mp3'
import fivePracticePicture from './five-practice-picture.mp3'
import fivePracticeShape from './five-practice-shape.mp3'
import fiveResult from './five-result.mp3'
import fiveSpeakChar from './five-speak-char.mp3'
import fiveSpeakSentence from './five-speak-sentence.mp3'
import fiveSpeakTargetSentence from './five-speak-target-sentence.mp3'
import fiveSpeakWord from './five-speak-word.mp3'
import fiveWordWuge from './five-word-wuge.mp3'
import fiveWriteDone from './five-write-done.mp3'
import fiveWriteSpeech from './five-write-speech.mp3'

/** 五字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'five-char',
    src: fiveChar,
    texts: ['五', '五。'],
  },
  {
    id: 'five-play-speech',
    src: fivePlaySpeech,
    texts: ['草地上飞来五只小蝴蝶！点一点，让它们飞到花朵上歇一歇。'],
  },
  {
    id: 'five-play-done',
    src: fivePlayDone,
    texts: ['五只小蝴蝶都歇在花朵上啦！一二三四五的五，就是这个五。'],
  },
  {
    id: 'five-learn-intro',
    src: fiveLearnIntro,
    texts: ['看一遍「五」怎么写。五，一二三四五的五。笔顺是：横、竖、横折、横，中间一竖竖下来。'],
  },
  {
    id: 'five-learn-char-zhi',
    src: fiveLearnCharZhi,
    texts: ['只', '只。'],
  },
  {
    id: 'five-learn-char-hu',
    src: fiveLearnCharHu,
    texts: ['蝴', '蝴。'],
  },
  {
    id: 'five-learn-char-die',
    src: fiveLearnCharDie,
    texts: ['蝶', '蝶。'],
  },
  {
    id: 'five-learn-char-fei',
    src: fiveLearnCharFei,
    texts: ['飞', '飞。'],
  },
  {
    id: 'five-learn-sentence',
    src: fiveLearnSentence,
    texts: ['记住这句话：五只蝴蝶飞。'],
  },
  {
    id: 'five-learn-final',
    src: fiveLearnFinal,
    texts: ['飞。五只蝴蝶飞！拼好啦！'],
  },
  {
    id: 'five-word-wuge',
    src: fiveWordWuge,
    texts: ['五个'],
  },
  {
    id: 'five-practice-listen',
    src: fivePracticeListen,
    texts: ['听一听：一二三四五的“五”字。请把它找出来。'],
  },
  {
    id: 'five-practice-picture',
    src: fivePracticePicture,
    texts: ['草地上歇着五只小蝴蝶。请找出“五”字。'],
  },
  {
    id: 'five-practice-shape',
    src: fivePracticeShape,
    texts: ['看字形：横折包着一竖，上下各有一横。哪个是“五”字？'],
  },
  {
    id: 'five-correct',
    src: fiveCorrect,
    texts: ['答对了，这是「五」字。'],
  },
  {
    id: 'five-write-speech',
    src: fiveWriteSpeech,
    texts: ['记住一二三四五的“五”：先写上面一横，再写中间竖，接着横折，最后写下面一横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'five-write-done',
    src: fiveWriteDone,
    texts: ['「五」写出来了'],
  },
  {
    id: 'five-speak-char',
    src: fiveSpeakChar,
    texts: ['请说 五。', '请说 五'],
  },
  {
    id: 'five-speak-word',
    src: fiveSpeakWord,
    texts: ['请说 五个。', '请说 五个'],
  },
  {
    id: 'five-speak-sentence',
    src: fiveSpeakSentence,
    texts: ['请说 五只蝴蝶飞。', '请说 五只蝴蝶飞'],
  },
  {
    id: 'five-speak-target-sentence',
    src: fiveSpeakTargetSentence,
    texts: ['五只蝴蝶飞。', '五只蝴蝶飞'],
  },
  {
    id: 'five-result',
    src: fiveResult,
    texts: ['太棒了！你已经认识一二三四五的“五”字，还会读五个啦！'],
  },
]

export default voiceClips
