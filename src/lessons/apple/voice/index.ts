import type { VoiceClip } from '@/audio/voice/types'

import appleChar from './apple-char.wav'
import appleCorrect from './apple-correct.wav'
import appleLearnCharChi from './apple-learn-char-chi.wav'
import appleLearnCharGuo from './apple-learn-char-guo.wav'
import appleLearnCharHao from './apple-learn-char-hao.wav'
import appleLearnCharZhen from './apple-learn-char-zhen.wav'
import appleLearnFinal from './apple-learn-final.wav'
import appleLearnIntro from './apple-learn-intro.wav'
import appleLearnSentence from './apple-learn-sentence.wav'
import applePlayDone from './apple-play-done.wav'
import applePlaySpeech from './apple-play-speech.wav'
import applePracticeListen from './apple-practice-listen.wav'
import applePracticePicture from './apple-practice-picture.wav'
import applePracticeShape from './apple-practice-shape.wav'
import applePracticeWrongListen from './apple-practice-wrong-listen.wav'
import applePracticeWrongPicture from './apple-practice-wrong-picture.wav'
import applePracticeWrongShape from './apple-practice-wrong-shape.wav'
import appleResult from './apple-result.wav'
import appleSpeakChar from './apple-speak-char.wav'
import appleSpeakSentence from './apple-speak-sentence.wav'
import appleSpeakTargetSentence from './apple-speak-target-sentence.wav'
import appleSpeakWord from './apple-speak-word.wav'
import appleStroke1 from './apple-stroke-1.wav'
import appleStroke2 from './apple-stroke-2.wav'
import appleStroke3 from './apple-stroke-3.wav'
import appleStroke4 from './apple-stroke-4.wav'
import appleStroke5 from './apple-stroke-5.wav'
import appleStroke6 from './apple-stroke-6.wav'
import appleStroke7 from './apple-stroke-7.wav'
import appleStroke8 from './apple-stroke-8.wav'
import appleWord from './apple-word.wav'
import appleWriteDone from './apple-write-done.wav'
import appleWriteSpeech from './apple-write-speech.wav'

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
  { id: 'apple-stroke-1', src: appleStroke1, texts: ['第一笔，横'] },
  { id: 'apple-stroke-2', src: appleStroke2, texts: ['第二笔，竖'] },
  { id: 'apple-stroke-3', src: appleStroke3, texts: ['第三笔，竖'] },
  { id: 'apple-stroke-4', src: appleStroke4, texts: ['第四笔，横'] },
  { id: 'apple-stroke-5', src: appleStroke5, texts: ['第五笔，点'] },
  { id: 'apple-stroke-6', src: appleStroke6, texts: ['第六笔，撇'] },
  { id: 'apple-stroke-7', src: appleStroke7, texts: ['第七笔，横'] },
  { id: 'apple-stroke-8', src: appleStroke8, texts: ['第八笔，竖'] },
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
    id: 'apple-practice-wrong-listen',
    src: applePracticeWrongListen,
    texts: ['听音找字：苹果的「苹」'],
  },
  {
    id: 'apple-practice-wrong-picture',
    src: applePracticeWrongPicture,
    texts: ['看图找字：苹果的「苹」'],
  },
  {
    id: 'apple-practice-wrong-shape',
    src: applePracticeWrongShape,
    texts: ['看字形找字：艹 + 平'],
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
