import type { VoiceClip } from '@/audio/voice/types'

import manyChar from './many-char.mp3'
import manyCorrect from './many-correct.mp3'
import manyLearnCharEr from './many-learn-char-er.mp3'
import manyLearnCharHua from './many-learn-char-hua.mp3'
import manyLearnCharZhen from './many-learn-char-zhen.mp3'
import manyLearnFinal from './many-learn-final.mp3'
import manyLearnIntro from './many-learn-intro.mp3'
import manyLearnSentence from './many-learn-sentence.mp3'
import manyPlayDone from './many-play-done.mp3'
import manyPlaySpeech from './many-play-speech.mp3'
import manyPracticeListen from './many-practice-listen.mp3'
import manyPracticePicture from './many-practice-picture.mp3'
import manyPracticeShape from './many-practice-shape.mp3'
import manyResult from './many-result.mp3'
import manySpeakChar from './many-speak-char.mp3'
import manySpeakSentence from './many-speak-sentence.mp3'
import manySpeakTargetSentence from './many-speak-target-sentence.mp3'
import manySpeakWord from './many-speak-word.mp3'
import manyWordDuo from './many-word-duo.mp3'
import manyWriteDone from './many-write-done.mp3'
import manyWriteSpeech from './many-write-speech.mp3'

/** 花园开花字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'many-char',
    src: manyChar,
    texts: ['多', '多。'],
  },
  {
    id: 'many-correct',
    src: manyCorrect,
    texts: ['答对了，这是「多」字。'],
  },
  {
    id: 'many-word-duo',
    src: manyWordDuo,
    texts: ['许多'],
  },
  {
    id: 'many-play-speech',
    src: manyPlaySpeech,
    texts: ['花园里有几朵小花苞。点一点花苞，让它们一朵接一朵开出来吧！'],
  },
  {
    id: 'many-play-done',
    src: manyPlayDone,
    texts: ['花儿开得多多的！这就是多少的“多”。'],
  },
  {
    id: 'many-learn-intro',
    src: manyLearnIntro,
    texts: ['看一遍「多」怎么写。多，多少的多。上面一个夕，下面一个夕，两个夕叠在一起。'],
  },
  {
    id: 'many-learn-char-hua',
    src: manyLearnCharHua,
    texts: ['花', '花。'],
  },
  {
    id: 'many-learn-char-er',
    src: manyLearnCharEr,
    texts: ['儿', '儿。'],
  },
  {
    id: 'many-learn-char-zhen',
    src: manyLearnCharZhen,
    texts: ['真', '真。'],
  },
  {
    id: 'many-learn-sentence',
    src: manyLearnSentence,
    texts: ['记住这句话：花儿真多。'],
  },
  {
    id: 'many-learn-final',
    src: manyLearnFinal,
    texts: ['多。花儿真多！拼好啦！'],
  },
  {
    id: 'many-practice-listen',
    src: manyPracticeListen,
    texts: ['听一听：许多的“多”字。请把它找出来。'],
  },
  {
    id: 'many-practice-picture',
    src: manyPracticePicture,
    texts: ['花园里开着许多小花。请找出“多”字。'],
  },
  {
    id: 'many-practice-shape',
    src: manyPracticeShape,
    texts: ['看字形：上面一个夕，下面一个夕，叠在一起。哪个是“多”字？'],
  },
  {
    id: 'many-write-speech',
    src: manyWriteSpeech,
    texts: ['记住多少的“多”：先写上面的夕，撇、横撇、点；再写下面的夕，撇、横撇、点。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'many-write-done',
    src: manyWriteDone,
    texts: ['「多」写出来了'],
  },
  {
    id: 'many-speak-char',
    src: manySpeakChar,
    texts: ['请说 多。', '请说 多'],
  },
  {
    id: 'many-speak-word',
    src: manySpeakWord,
    texts: ['请说 许多。', '请说 许多'],
  },
  {
    id: 'many-speak-sentence',
    src: manySpeakSentence,
    texts: ['请说 许多好朋友。', '请说 许多好朋友'],
  },
  {
    id: 'many-speak-target-sentence',
    src: manySpeakTargetSentence,
    texts: ['许多好朋友。', '许多好朋友'],
  },
  {
    id: 'many-result',
    src: manyResult,
    texts: ['太棒了！你已经认识多少的“多”字，还会读许多啦！'],
  },
]

export default voiceClips
