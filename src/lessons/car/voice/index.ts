import type { VoiceClip } from '@/audio/voice/types'

import carChar from './car-char.mp3'
import carCorrect from './car-correct.mp3'
import carWordQiche from './car-word-qiche.mp3'
import carLearnCharBa from './car-learn-char-ba.mp3'
import carLearnCharKai from './car-learn-char-kai.mp3'
import carLearnCharQi from './car-learn-char-qi.mp3'
import carLearnFinal from './car-learn-final.mp3'
import carLearnIntro from './car-learn-intro.mp3'
import carLearnSentence from './car-learn-sentence.mp3'
import carPlayDone from './car-play-done.mp3'
import carPlaySpeech from './car-play-speech.mp3'
import carPracticeListen from './car-practice-listen.mp3'
import carPracticePicture from './car-practice-picture.mp3'
import carPracticeShape from './car-practice-shape.mp3'
import carResult from './car-result.mp3'
import carSpeakChar from './car-speak-char.mp3'
import carSpeakSentence from './car-speak-sentence.mp3'
import carSpeakTargetSentence from './car-speak-target-sentence.mp3'
import carSpeakWord from './car-speak-word.mp3'
import carWriteDone from './car-write-done.mp3'
import carWriteSpeech from './car-write-speech.mp3'

/** 小汽车洗车字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'car-char',
    src: carChar,
    texts: ['车', '车。'],
  },
  {
    id: 'car-correct',
    src: carCorrect,
    texts: ['答对了，这是「车」字。'],
  },
  {
    id: 'car-word-qiche',
    src: carWordQiche,
    texts: ['汽车'],
  },
  {
    id: 'car-play-speech',
    src: carPlaySpeech,
    texts: ['小汽车身上弄脏啦！点一点泡泡，帮它把身上洗得干干净净吧。'],
  },
  {
    id: 'car-play-done',
    src: carPlayDone,
    texts: ['洗干净啦！这就是汽车的车。'],
  },
  {
    id: 'car-learn-intro',
    src: carLearnIntro,
    texts: ['看一遍「车」怎么写。车，汽车的车。上面一横，中间撇折，下面一横一竖。'],
  },
  {
    id: 'car-learn-char-ba',
    src: carLearnCharBa,
    texts: ['爸', '爸。'],
  },
  {
    id: 'car-learn-char-kai',
    src: carLearnCharKai,
    texts: ['开', '开。'],
  },
  {
    id: 'car-learn-char-qi',
    src: carLearnCharQi,
    texts: ['汽', '汽。'],
  },
  {
    id: 'car-learn-sentence',
    src: carLearnSentence,
    texts: ['记住这句话：爸爸开汽车。'],
  },
  {
    id: 'car-learn-final',
    src: carLearnFinal,
    texts: ['车。爸爸开汽车！拼好啦！'],
  },
  {
    id: 'car-practice-listen',
    src: carPracticeListen,
    texts: ['听，小汽车嘀嘀嘀地开过来。请找出「车」字。'],
  },
  {
    id: 'car-practice-picture',
    src: carPracticePicture,
    texts: ['这是一辆小汽车。请找出汽车的「车」字。'],
  },
  {
    id: 'car-practice-shape',
    src: carPracticeShape,
    texts: ['看字形：上面一横，中间撇折，下面一横一竖。哪个是「车」字？'],
  },
  {
    id: 'car-write-speech',
    src: carWriteSpeech,
    texts: ['记住汽车的“车”：先写一横，再写撇折，然后一横，最后一竖。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'car-write-done',
    src: carWriteDone,
    texts: ['「车」写出来了'],
  },
  {
    id: 'car-speak-char',
    src: carSpeakChar,
    texts: ['请说 车。', '请说 车'],
  },
  {
    id: 'car-speak-word',
    src: carSpeakWord,
    texts: ['请说 汽车。', '请说 汽车'],
  },
  {
    id: 'car-speak-sentence',
    src: carSpeakSentence,
    texts: ['请说 爸爸开汽车。', '请说 爸爸开汽车'],
  },
  {
    id: 'car-speak-target-sentence',
    src: carSpeakTargetSentence,
    texts: ['爸爸开汽车。', '爸爸开汽车'],
  },
  {
    id: 'car-result',
    src: carResult,
    texts: ['太棒了！你已经认识了汽车的“车”字！'],
  },
]

export default voiceClips
