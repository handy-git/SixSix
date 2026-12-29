import type { VoiceClip } from '@/audio/voice/types'

import stoneChar from './stone-char.mp3'
import stoneCorrect from './stone-correct.mp3'
import stoneLearnCharJian from './stone-learn-char-jian.mp3'
import stoneLearnCharQi from './stone-learn-char-qi.mp3'
import stoneLearnCharXiao from './stone-learn-char-xiao.mp3'
import stoneLearnCharTou from './stone-learn-char-tou.mp3'
import stoneLearnFinal from './stone-learn-final.mp3'
import stoneLearnIntro from './stone-learn-intro.mp3'
import stoneLearnSentence from './stone-learn-sentence.mp3'
import stonePlayDone from './stone-play-done.mp3'
import stonePlaySpeech from './stone-play-speech.mp3'
import stonePracticeListen from './stone-practice-listen.mp3'
import stonePracticePicture from './stone-practice-picture.mp3'
import stonePracticeShape from './stone-practice-shape.mp3'
import stoneResult from './stone-result.mp3'
import stoneSpeakChar from './stone-speak-char.mp3'
import stoneSpeakSentence from './stone-speak-sentence.mp3'
import stoneSpeakTargetSentence from './stone-speak-target-sentence.mp3'
import stoneSpeakWord from './stone-speak-word.mp3'
import stoneWordShitou from './stone-word-shitou.mp3'
import stoneWriteDone from './stone-write-done.mp3'
import stoneWriteSpeech from './stone-write-speech.mp3'

/** 石字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'stone-char',
    src: stoneChar,
    texts: ['石', '石。'],
  },
  {
    id: 'stone-play-speech',
    src: stonePlaySpeech,
    texts: ['山坡下有几颗小石头。点一点，把它们捡到一起堆成小石堆，跟着读一遍“石”。'],
  },
  {
    id: 'stone-play-done',
    src: stonePlayDone,
    texts: ['小石堆堆好啦！这就是石头的“石”。'],
  },
  {
    id: 'stone-learn-intro',
    src: stoneLearnIntro,
    texts: ['看一遍「石」怎么写。石，石头的石。一横在上面，撇下来，中间一竖，再横折，最后一横。'],
  },
  {
    id: 'stone-learn-char-jian',
    src: stoneLearnCharJian,
    texts: ['捡', '捡。'],
  },
  {
    id: 'stone-learn-char-qi',
    src: stoneLearnCharQi,
    texts: ['起', '起。'],
  },
  {
    id: 'stone-learn-char-xiao',
    src: stoneLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'stone-learn-char-tou',
    src: stoneLearnCharTou,
    texts: ['头', '头。'],
  },
  {
    id: 'stone-learn-sentence',
    src: stoneLearnSentence,
    texts: ['记住这句话：捡起小石头。'],
  },
  {
    id: 'stone-learn-final',
    src: stoneLearnFinal,
    texts: ['头。捡起小石头！拼好啦！'],
  },
  {
    id: 'stone-word-shitou',
    src: stoneWordShitou,
    texts: ['石头'],
  },
  {
    id: 'stone-practice-listen',
    src: stonePracticeListen,
    texts: ['听一听：石头的“石”字。请把它找出来。'],
  },
  {
    id: 'stone-practice-picture',
    src: stonePracticePicture,
    texts: ['这是地上硬硬的小石头。请找出“石”字。'],
  },
  {
    id: 'stone-practice-shape',
    src: stonePracticeShape,
    texts: ['看字形：上面一横，撇下来，下面一个方方的小日子。哪个是“石”字？'],
  },
  {
    id: 'stone-correct',
    src: stoneCorrect,
    texts: ['答对了，这是「石」字。'],
  },
  {
    id: 'stone-write-speech',
    src: stoneWriteSpeech,
    texts: ['记住石头的“石”：先写上面一横，再写左边一撇，接着写中间一竖，然后横折，最后写下面一横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'stone-write-done',
    src: stoneWriteDone,
    texts: ['「石」写出来了'],
  },
  {
    id: 'stone-speak-char',
    src: stoneSpeakChar,
    texts: ['请说 石。', '请说 石'],
  },
  {
    id: 'stone-speak-word',
    src: stoneSpeakWord,
    texts: ['请说 石头。', '请说 石头'],
  },
  {
    id: 'stone-speak-sentence',
    src: stoneSpeakSentence,
    texts: ['请说 捡起小石头。', '请说 捡起小石头'],
  },
  {
    id: 'stone-speak-target-sentence',
    src: stoneSpeakTargetSentence,
    texts: ['捡起小石头。', '捡起小石头'],
  },
  {
    id: 'stone-result',
    src: stoneResult,
    texts: ['太棒了！你已经认识石头的“石”字，还会读石头啦！'],
  },
]

export default voiceClips
