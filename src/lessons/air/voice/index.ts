import type { VoiceClip } from '@/audio/voice/types'

import airChar from './air-char.mp3'
import airCorrect from './air-correct.mp3'
import airLearnCharFei from './air-learn-char-fei.mp3'
import airLearnCharQiu from './air-learn-char-qiu.mp3'
import airLearnCharShang from './air-learn-char-shang.mp3'
import airLearnCharTian from './air-learn-char-tian.mp3'
import airLearnFinal from './air-learn-final.mp3'
import airLearnIntro from './air-learn-intro.mp3'
import airLearnSentence from './air-learn-sentence.mp3'
import airPlayDone from './air-play-done.mp3'
import airPlaySpeech from './air-play-speech.mp3'
import airPracticeListen from './air-practice-listen.mp3'
import airPracticePicture from './air-practice-picture.mp3'
import airPracticeShape from './air-practice-shape.mp3'
import airResult from './air-result.mp3'
import airSpeakChar from './air-speak-char.mp3'
import airSpeakSentence from './air-speak-sentence.mp3'
import airSpeakTargetSentence from './air-speak-target-sentence.mp3'
import airSpeakWord from './air-speak-word.mp3'
import airWordQiqiu from './air-word-qiqiu.mp3'
import airWriteDone from './air-write-done.mp3'
import airWriteSpeech from './air-write-speech.mp3'

/** 气字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'air-char',
    src: airChar,
    texts: ['气', '气。'],
  },
  {
    id: 'air-correct',
    src: airCorrect,
    texts: ['答对了，这是「气」字。'],
  },
  {
    id: 'air-word-qiqiu',
    src: airWordQiqiu,
    texts: ['气球'],
  },
  {
    id: 'air-play-speech',
    src: airPlaySpeech,
    texts: ['草地上拴着三只小气球。点一点气球，松开手，让它们飞上天吧。'],
  },
  {
    id: 'air-play-done',
    src: airPlayDone,
    texts: ['三只气球都飞上天啦！气球的气，就是这个气字。'],
  },
  {
    id: 'air-learn-intro',
    src: airLearnIntro,
    texts: ['看一遍「气」怎么写。气，气球的气。先写一撇，再写两横，最后横折弯钩把它兜住。'],
  },
  {
    id: 'air-learn-char-qiu',
    src: airLearnCharQiu,
    texts: ['球', '球。'],
  },
  {
    id: 'air-learn-char-fei',
    src: airLearnCharFei,
    texts: ['飞', '飞。'],
  },
  {
    id: 'air-learn-char-shang',
    src: airLearnCharShang,
    texts: ['上', '上。'],
  },
  {
    id: 'air-learn-char-tian',
    src: airLearnCharTian,
    texts: ['天', '天。'],
  },
  {
    id: 'air-learn-sentence',
    src: airLearnSentence,
    texts: ['记住这句话：气球飞上天。'],
  },
  {
    id: 'air-learn-final',
    src: airLearnFinal,
    texts: ['天。气球飞上天！拼好啦！'],
  },
  {
    id: 'air-practice-listen',
    src: airPracticeListen,
    texts: ['听一听：气球的“气”字。请把它找出来。'],
  },
  {
    id: 'air-practice-picture',
    src: airPracticePicture,
    texts: ['这是小气球。请找出气球的“气”字。'],
  },
  {
    id: 'air-practice-shape',
    src: airPracticeShape,
    texts: ['看字形：一撇、两横，再横折弯钩。哪个是气球的“气”字？'],
  },
  {
    id: 'air-write-speech',
    src: airWriteSpeech,
    texts: ['记住气球的“气”：先写撇，再写横，接着写横，最后横折弯钩。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'air-write-done',
    src: airWriteDone,
    texts: ['「气」写出来了'],
  },
  {
    id: 'air-speak-char',
    src: airSpeakChar,
    texts: ['请说 气。', '请说 气'],
  },
  {
    id: 'air-speak-word',
    src: airSpeakWord,
    texts: ['请说 气球。', '请说 气球'],
  },
  {
    id: 'air-speak-sentence',
    src: airSpeakSentence,
    texts: ['请说 气球飞上天。', '请说 气球飞上天'],
  },
  {
    id: 'air-speak-target-sentence',
    src: airSpeakTargetSentence,
    texts: ['气球飞上天。', '气球飞上天'],
  },
  {
    id: 'air-result',
    src: airResult,
    texts: ['太棒了！你已经认识了气球的“气”字，还会读气球啦！'],
  },
]

export default voiceClips
