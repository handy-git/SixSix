import type { VoiceClip } from '@/audio/voice/types'

import horseChar from './horse-char.mp3'
import horseCorrect from './horse-correct.mp3'
import horseLearnCharDa from './horse-learn-char-da.mp3'
import horseLearnCharPao from './horse-learn-char-pao.mp3'
import horseLearnCharXiao from './horse-learn-char-xiao.mp3'
import horseLearnFinal from './horse-learn-final.mp3'
import horseLearnIntro from './horse-learn-intro.mp3'
import horseLearnSentence from './horse-learn-sentence.mp3'
import horsePlayDone from './horse-play-done.mp3'
import horsePlaySpeech from './horse-play-speech.mp3'
import horsePracticeListen from './horse-practice-listen.mp3'
import horsePracticePicture from './horse-practice-picture.mp3'
import horsePracticeShape from './horse-practice-shape.mp3'
import horseResult from './horse-result.mp3'
import horseSpeakChar from './horse-speak-char.mp3'
import horseSpeakSentence from './horse-speak-sentence.mp3'
import horseSpeakTargetSentence from './horse-speak-target-sentence.mp3'
import horseSpeakWord from './horse-speak-word.mp3'
import horseWordXiaoma from './horse-word-xiaoma.mp3'
import horseWriteDone from './horse-write-done.mp3'
import horseWriteSpeech from './horse-write-speech.mp3'

/** 小马哒哒跑字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'horse-char',
    src: horseChar,
    texts: ['马', '马。'],
  },
  {
    id: 'horse-correct',
    src: horseCorrect,
    texts: ['答对了，这是「马」字。'],
  },
  {
    id: 'horse-word-xiaoma',
    src: horseWordXiaoma,
    texts: ['小马'],
  },
  {
    id: 'horse-play-speech',
    src: horsePlaySpeech,
    texts: ['小马哒哒哒，想跑到草地的那一头。点一下小马，让它往前跑一步吧！'],
  },
  {
    id: 'horse-play-done',
    src: horsePlayDone,
    texts: ['小马跑过来啦！这就是小马的马。'],
  },
  {
    id: 'horse-learn-intro',
    src: horseLearnIntro,
    texts: ['看一遍「马」怎么写。马，小马的马。先写横折，再写竖折折钩，最后写一横。'],
  },
  {
    id: 'horse-learn-char-xiao',
    src: horseLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'horse-learn-char-da',
    src: horseLearnCharDa,
    texts: ['哒', '哒。'],
  },
  {
    id: 'horse-learn-char-pao',
    src: horseLearnCharPao,
    texts: ['跑', '跑。'],
  },
  {
    id: 'horse-learn-sentence',
    src: horseLearnSentence,
    texts: ['记住这句话：小马哒哒跑。'],
  },
  {
    id: 'horse-learn-final',
    src: horseLearnFinal,
    texts: ['跑。小马哒哒跑！拼好啦！'],
  },
  {
    id: 'horse-practice-listen',
    src: horsePracticeListen,
    texts: ['听，小马哒哒哒地跑。请找出「马」字。'],
  },
  {
    id: 'horse-practice-picture',
    src: horsePracticePicture,
    texts: ['草地上站着一匹小马。请找出「马」字。'],
  },
  {
    id: 'horse-practice-shape',
    src: horsePracticeShape,
    texts: ['看字形：横折、竖折折钩，最后一横。哪个是「马」字？'],
  },
  {
    id: 'horse-write-speech',
    src: horseWriteSpeech,
    texts: ['记住小马的“马”：先写横折，再写竖折折钩，最后写一横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'horse-write-done',
    src: horseWriteDone,
    texts: ['「马」写出来了'],
  },
  {
    id: 'horse-speak-char',
    src: horseSpeakChar,
    texts: ['请说 马。', '请说 马'],
  },
  {
    id: 'horse-speak-word',
    src: horseSpeakWord,
    texts: ['请说 小马。', '请说 小马'],
  },
  {
    id: 'horse-speak-sentence',
    src: horseSpeakSentence,
    texts: ['请说 小马哒哒跑。', '请说 小马哒哒跑'],
  },
  {
    id: 'horse-speak-target-sentence',
    src: horseSpeakTargetSentence,
    texts: ['小马哒哒跑。', '小马哒哒跑'],
  },
  {
    id: 'horse-result',
    src: horseResult,
    texts: ['太棒了！你已经认识了小马的“马”！'],
  },
]

export default voiceClips
