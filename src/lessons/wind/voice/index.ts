import type { VoiceClip } from '@/audio/voice/types'

import windChar from './wind-char.mp3'
import windCorrect from './wind-correct.mp3'
import windLearnCharChe from './wind-learn-char-che.mp3'
import windLearnCharChui from './wind-learn-char-chui.mp3'
import windLearnCharZhuan from './wind-learn-char-zhuan.mp3'
import windLearnFinal from './wind-learn-final.mp3'
import windLearnIntro from './wind-learn-intro.mp3'
import windLearnSentence from './wind-learn-sentence.mp3'
import windPlayDone from './wind-play-done.mp3'
import windPlaySpeech from './wind-play-speech.mp3'
import windPracticeListen from './wind-practice-listen.mp3'
import windPracticePicture from './wind-practice-picture.mp3'
import windPracticeShape from './wind-practice-shape.mp3'
import windResult from './wind-result.mp3'
import windSpeakChar from './wind-speak-char.mp3'
import windSpeakSentence from './wind-speak-sentence.mp3'
import windSpeakTargetSentence from './wind-speak-target-sentence.mp3'
import windSpeakWord from './wind-speak-word.mp3'
import windWordFengche from './wind-word-fengche.mp3'
import windWriteDone from './wind-write-done.mp3'
import windWriteSpeech from './wind-write-speech.mp3'

/** 风字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'wind-char',
    src: windChar,
    texts: ['风', '风。'],
  },
  {
    id: 'wind-correct',
    src: windCorrect,
    texts: ['答对了，这是「风」字。'],
  },
  {
    id: 'wind-word-fengche',
    src: windWordFengche,
    texts: ['风车'],
  },
  {
    id: 'wind-play-speech',
    src: windPlaySpeech,
    texts: ['风来啦！点一点小风车，让风把它吹得转起来吧。'],
  },
  {
    id: 'wind-play-done',
    src: windPlayDone,
    texts: ['三个小风车都转起来啦！它们都是大风的风。'],
  },
  {
    id: 'wind-learn-intro',
    src: windLearnIntro,
    texts: ['看一遍「风」怎么写。风，大风的风。外面是几字框，里面一撇一点。'],
  },
  {
    id: 'wind-learn-char-chui',
    src: windLearnCharChui,
    texts: ['吹', '吹。'],
  },
  {
    id: 'wind-learn-char-che',
    src: windLearnCharChe,
    texts: ['车', '车。'],
  },
  {
    id: 'wind-learn-char-zhuan',
    src: windLearnCharZhuan,
    texts: ['转', '转。'],
  },
  {
    id: 'wind-learn-sentence',
    src: windLearnSentence,
    texts: ['记住这句话：风吹风车转。'],
  },
  {
    id: 'wind-learn-final',
    src: windLearnFinal,
    texts: ['转。风吹风车转！拼好啦！'],
  },
  {
    id: 'wind-practice-listen',
    src: windPracticeListen,
    texts: ['听一听：大风的“风”字。请把它找出来。'],
  },
  {
    id: 'wind-practice-picture',
    src: windPracticePicture,
    texts: ['这是小风车。请找出风车的“风”字。'],
  },
  {
    id: 'wind-practice-shape',
    src: windPracticeShape,
    texts: ['看字形：外面是几字框，里面一撇一点。哪个是大风的“风”字？'],
  },
  {
    id: 'wind-write-speech',
    src: windWriteSpeech,
    texts: ['记住大风的“风”：先写撇，再写横斜钩，接着撇，最后写点。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'wind-write-done',
    src: windWriteDone,
    texts: ['「风」写出来了'],
  },
  {
    id: 'wind-speak-char',
    src: windSpeakChar,
    texts: ['请说 风。', '请说 风'],
  },
  {
    id: 'wind-speak-word',
    src: windSpeakWord,
    texts: ['请说 风车。', '请说 风车'],
  },
  {
    id: 'wind-speak-sentence',
    src: windSpeakSentence,
    texts: ['请说 风吹风车转。', '请说 风吹风车转'],
  },
  {
    id: 'wind-speak-target-sentence',
    src: windSpeakTargetSentence,
    texts: ['风吹风车转。', '风吹风车转'],
  },
  {
    id: 'wind-result',
    src: windResult,
    texts: ['太棒了！你已经认识了大风的“风”字，还会读风车啦！'],
  },
]

export default voiceClips
