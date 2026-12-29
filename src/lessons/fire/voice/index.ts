import type { VoiceClip } from '@/audio/voice/types'

import fireChar from './fire-char.mp3'
import fireCorrect from './fire-correct.mp3'
import fireLearnCharMiao from './fire-learn-char-miao.mp3'
import fireLearnCharNuan from './fire-learn-char-nuan.mp3'
import fireLearnCharXiao from './fire-learn-char-xiao.mp3'
import fireLearnCharYang from './fire-learn-char-yang.mp3'
import fireLearnFinal from './fire-learn-final.mp3'
import fireLearnIntro from './fire-learn-intro.mp3'
import fireLearnSentence from './fire-learn-sentence.mp3'
import firePlayDone from './fire-play-done.mp3'
import firePlaySpeech from './fire-play-speech.mp3'
import firePracticeListen from './fire-practice-listen.mp3'
import firePracticePicture from './fire-practice-picture.mp3'
import firePracticeShape from './fire-practice-shape.mp3'
import fireResult from './fire-result.mp3'
import fireSpeakChar from './fire-speak-char.mp3'
import fireSpeakSentence from './fire-speak-sentence.mp3'
import fireSpeakTargetSentence from './fire-speak-target-sentence.mp3'
import fireSpeakWord from './fire-speak-word.mp3'
import fireWordHuoche from './fire-word-huoche.mp3'
import fireWriteDone from './fire-write-done.mp3'
import fireWriteSpeech from './fire-write-speech.mp3'

/** 小火堆字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'fire-char',
    src: fireChar,
    texts: ['火', '火。'],
  },
  {
    id: 'fire-correct',
    src: fireCorrect,
    texts: ['答对了，这是「火」字。'],
  },
  {
    id: 'fire-word-huoche',
    src: fireWordHuoche,
    texts: ['火车'],
  },
  {
    id: 'fire-play-speech',
    src: firePlaySpeech,
    texts: ['天黑啦，暖暖的小火堆照亮了大家。点一点小火苗，让它跳一跳吧！'],
  },
  {
    id: 'fire-play-done',
    src: firePlayDone,
    texts: ['小火苗暖洋洋！这就是大火的火。'],
  },
  {
    id: 'fire-learn-intro',
    src: fireLearnIntro,
    texts: ['看一遍「火」怎么写。火，火车的火。上面一点，左边一撇，右边一撇，再写一捺。'],
  },
  {
    id: 'fire-learn-char-xiao',
    src: fireLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'fire-learn-char-miao',
    src: fireLearnCharMiao,
    texts: ['苗', '苗。'],
  },
  {
    id: 'fire-learn-char-nuan',
    src: fireLearnCharNuan,
    texts: ['暖', '暖。'],
  },
  {
    id: 'fire-learn-char-yang',
    src: fireLearnCharYang,
    texts: ['洋', '洋。'],
  },
  {
    id: 'fire-learn-sentence',
    src: fireLearnSentence,
    texts: ['记住这句话：小火苗暖洋洋。'],
  },
  {
    id: 'fire-learn-final',
    src: fireLearnFinal,
    texts: ['洋。小火苗暖洋洋！拼好啦！'],
  },
  {
    id: 'fire-practice-listen',
    src: firePracticeListen,
    texts: ['听，小火苗噼噼啪啪响。请找出「火」字。'],
  },
  {
    id: 'fire-practice-picture',
    src: firePracticePicture,
    texts: ['暖暖的小火苗，照亮了夜晚。请找出「火」字。'],
  },
  {
    id: 'fire-practice-shape',
    src: firePracticeShape,
    texts: ['看字形：上面一点，两边撇捺张开。哪个是「火」字？'],
  },
  {
    id: 'fire-write-speech',
    src: fireWriteSpeech,
    texts: ['记住大火的“火”：上面一点，先写左边一撇，再写右边一撇，最后写一捺。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'fire-write-done',
    src: fireWriteDone,
    texts: ['「火」写出来了'],
  },
  {
    id: 'fire-speak-char',
    src: fireSpeakChar,
    texts: ['请说 火。', '请说 火'],
  },
  {
    id: 'fire-speak-word',
    src: fireSpeakWord,
    texts: ['请说 火车。', '请说 火车'],
  },
  {
    id: 'fire-speak-sentence',
    src: fireSpeakSentence,
    texts: ['请说 小火苗暖洋洋。', '请说 小火苗暖洋洋'],
  },
  {
    id: 'fire-speak-target-sentence',
    src: fireSpeakTargetSentence,
    texts: ['小火苗暖洋洋。', '小火苗暖洋洋'],
  },
  {
    id: 'fire-result',
    src: fireResult,
    texts: ['太棒了！你已经认识了火，还会读火车啦！'],
  },
]

export default voiceClips
