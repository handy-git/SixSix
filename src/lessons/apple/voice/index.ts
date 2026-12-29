import type { VoiceClip } from '@/audio/voice/types'

import appleChar from './apple-char.mp3'
import appleCorrect from './apple-correct.mp3'
import appleLearnCharChi from './apple-learn-char-chi.mp3'
import appleLearnCharGuo from './apple-learn-char-guo.mp3'
import appleLearnCharHao from './apple-learn-char-hao.mp3'
import appleLearnCharZhen from './apple-learn-char-zhen.mp3'
import appleLearnFinal from './apple-learn-final.mp3'
import appleLearnIntro from './apple-learn-intro.mp3'
import appleLearnSentence from './apple-learn-sentence.mp3'
import applePlayDone from './apple-play-done.mp3'
import applePlaySpeech from './apple-play-speech.mp3'
import applePracticeListen from './apple-practice-listen.mp3'
import applePracticePicture from './apple-practice-picture.mp3'
import applePracticeShape from './apple-practice-shape.mp3'
import appleResult from './apple-result.mp3'
import appleSpeakChar from './apple-speak-char.mp3'
import appleSpeakSentence from './apple-speak-sentence.mp3'
import appleSpeakTargetSentence from './apple-speak-target-sentence.mp3'
import appleSpeakWord from './apple-speak-word.mp3'
import appleWord from './apple-word.mp3'
import appleWriteDone from './apple-write-done.mp3'
import appleWriteSpeech from './apple-write-speech.mp3'

/** 苹果字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'apple-char',
    src: appleChar,
    texts: ['苹', '苹。'],
  },
  {
    id: 'apple-correct',
    src: appleCorrect,
    texts: ['答对了，这是「苹」字。'],
  },
  {
    id: 'apple-word',
    src: appleWord,
    texts: ['苹果'],
  },
  {
    id: 'apple-play-speech',
    src: applePlaySpeech,
    texts: ['摘苹果啦！每摘一个，就跟着读一遍苹果的「苹」。'],
  },
  {
    id: 'apple-play-done',
    src: applePlayDone,
    texts: ['三个苹果都摘到啦！它们都是苹果的苹。'],
  },
  {
    id: 'apple-learn-intro',
    src: appleLearnIntro,
    texts: ['看一遍「苹」怎么写。苹，苹果的苹。上面是草字头，下面是平。'],
  },
  {
    id: 'apple-learn-char-guo',
    src: appleLearnCharGuo,
    texts: ['果', '果。'],
  },
  {
    id: 'apple-learn-char-zhen',
    src: appleLearnCharZhen,
    texts: ['真', '真。'],
  },
  {
    id: 'apple-learn-char-hao',
    src: appleLearnCharHao,
    texts: ['好', '好。'],
  },
  {
    id: 'apple-learn-char-chi',
    src: appleLearnCharChi,
    texts: ['吃', '吃。'],
  },
  {
    id: 'apple-learn-sentence',
    src: appleLearnSentence,
    texts: ['记住这句话：苹果真好吃。'],
  },
  {
    id: 'apple-learn-final',
    src: appleLearnFinal,
    texts: ['吃。苹果真好吃！拼好啦！'],
  },
  {
    id: 'apple-practice-listen',
    src: applePracticeListen,
    texts: ['听一听：苹果的“苹”字。请把它找出来。'],
  },
  {
    id: 'apple-practice-picture',
    src: applePracticePicture,
    texts: ['这是苹果。请找出苹果的“苹”字。'],
  },
  {
    id: 'apple-practice-shape',
    src: applePracticeShape,
    texts: ['看字形：上面是草字头“艹”，下面是“平”。哪个是苹果的“苹”字？'],
  },
  {
    id: 'apple-write-speech',
    src: appleWriteSpeech,
    texts: ['记住苹果的“苹”：上面是草字头，下面是平。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'apple-write-done',
    src: appleWriteDone,
    texts: ['「苹」写出来了'],
  },
  {
    id: 'apple-speak-char',
    src: appleSpeakChar,
    texts: ['请说 苹。', '请说 苹'],
  },
  {
    id: 'apple-speak-word',
    src: appleSpeakWord,
    texts: ['请说 苹果。', '请说 苹果'],
  },
  {
    id: 'apple-speak-sentence',
    src: appleSpeakSentence,
    texts: ['请说 苹果红红的，甜甜的。', '请说 苹果红红的，甜甜的'],
  },
  {
    id: 'apple-speak-target-sentence',
    src: appleSpeakTargetSentence,
    texts: ['苹果红红的，甜甜的。', '苹果红红的，甜甜的'],
  },
  {
    id: 'apple-result',
    src: appleResult,
    texts: ['太棒了！你已经认识了苹果的“苹”字，还会读苹果啦！'],
  },
]

export default voiceClips
