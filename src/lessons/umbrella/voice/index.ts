import type { VoiceClip } from '@/audio/voice/types'

import umbrellaChar from './umbrella-char.mp3'
import umbrellaCorrect from './umbrella-correct.mp3'
import umbrellaLearnCharHao from './umbrella-learn-char-hao.mp3'
import umbrellaLearnCharHua from './umbrella-learn-char-hua.mp3'
import umbrellaLearnCharKan from './umbrella-learn-char-kan.mp3'
import umbrellaLearnCharXiao from './umbrella-learn-char-xiao.mp3'
import umbrellaLearnCharZhen from './umbrella-learn-char-zhen.mp3'
import umbrellaLearnFinal from './umbrella-learn-final.mp3'
import umbrellaLearnIntro from './umbrella-learn-intro.mp3'
import umbrellaLearnSentence from './umbrella-learn-sentence.mp3'
import umbrellaPlayDone from './umbrella-play-done.mp3'
import umbrellaPlaySpeech from './umbrella-play-speech.mp3'
import umbrellaPracticeListen from './umbrella-practice-listen.mp3'
import umbrellaPracticePicture from './umbrella-practice-picture.mp3'
import umbrellaPracticeShape from './umbrella-practice-shape.mp3'
import umbrellaResult from './umbrella-result.mp3'
import umbrellaSpeakChar from './umbrella-speak-char.mp3'
import umbrellaSpeakSentence from './umbrella-speak-sentence.mp3'
import umbrellaSpeakTargetSentence from './umbrella-speak-target-sentence.mp3'
import umbrellaSpeakWord from './umbrella-speak-word.mp3'
import umbrellaWordYusan from './umbrella-word-yusan.mp3'
import umbrellaWriteDone from './umbrella-write-done.mp3'
import umbrellaWriteSpeech from './umbrella-write-speech.mp3'

/** 撑开小伞字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'umbrella-char',
    src: umbrellaChar,
    texts: ['伞', '伞。'],
  },
  {
    id: 'umbrella-correct',
    src: umbrellaCorrect,
    texts: ['答对了，这是「伞」字。'],
  },
  {
    id: 'umbrella-word-yusan',
    src: umbrellaWordYusan,
    texts: ['雨伞'],
  },
  {
    id: 'umbrella-play-speech',
    src: umbrellaPlaySpeech,
    texts: ['哗啦啦，下雨啦！草地上放着几把收拢的小伞，点一点，把它们一把一把撑开吧！'],
  },
  {
    id: 'umbrella-play-done',
    src: umbrellaPlayDone,
    texts: ['小伞都撑开啦！这就是雨伞的伞。'],
  },
  {
    id: 'umbrella-learn-intro',
    src: umbrellaLearnIntro,
    texts: ['看一遍「伞」怎么写。伞，雨伞的伞。上面一撇一捺像伞盖，中间一点一撇是伞骨，下面一横一竖是伞杆。'],
  },
  {
    id: 'umbrella-learn-char-xiao',
    src: umbrellaLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'umbrella-learn-char-hua',
    src: umbrellaLearnCharHua,
    texts: ['花', '花。'],
  },
  {
    id: 'umbrella-learn-char-zhen',
    src: umbrellaLearnCharZhen,
    texts: ['真', '真。'],
  },
  {
    id: 'umbrella-learn-char-hao',
    src: umbrellaLearnCharHao,
    texts: ['好', '好。'],
  },
  {
    id: 'umbrella-learn-char-kan',
    src: umbrellaLearnCharKan,
    texts: ['看', '看。'],
  },
  {
    id: 'umbrella-learn-sentence',
    src: umbrellaLearnSentence,
    texts: ['记住这句话：小花伞真好看。'],
  },
  {
    id: 'umbrella-learn-final',
    src: umbrellaLearnFinal,
    texts: ['看。小花伞真好看！拼好啦！'],
  },
  {
    id: 'umbrella-practice-listen',
    src: umbrellaPracticeListen,
    texts: ['撑着雨伞挡风雨。请找出「伞」字。'],
  },
  {
    id: 'umbrella-practice-picture',
    src: umbrellaPracticePicture,
    texts: ['一把撑开的小伞，下雨时可以遮雨。请找出「伞」字。'],
  },
  {
    id: 'umbrella-practice-shape',
    src: umbrellaPracticeShape,
    texts: ['看字形：上面撇捺当伞盖，下面一横一竖当伞杆。哪个是「伞」字？'],
  },
  {
    id: 'umbrella-write-speech',
    src: umbrellaWriteSpeech,
    texts: ['记住雨伞的“伞”：先写上面一撇一捺，中间写一点一撇，最后写一横一竖。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'umbrella-write-done',
    src: umbrellaWriteDone,
    texts: ['「伞」写出来了'],
  },
  {
    id: 'umbrella-speak-char',
    src: umbrellaSpeakChar,
    texts: ['请说 伞。', '请说 伞'],
  },
  {
    id: 'umbrella-speak-word',
    src: umbrellaSpeakWord,
    texts: ['请说 雨伞。', '请说 雨伞'],
  },
  {
    id: 'umbrella-speak-sentence',
    src: umbrellaSpeakSentence,
    texts: ['请说 小花伞真好看。', '请说 小花伞真好看'],
  },
  {
    id: 'umbrella-speak-target-sentence',
    src: umbrellaSpeakTargetSentence,
    texts: ['小花伞真好看。', '小花伞真好看'],
  },
  {
    id: 'umbrella-result',
    src: umbrellaResult,
    texts: ['太棒了！你已经认识了雨伞的伞！'],
  },
]

export default voiceClips
