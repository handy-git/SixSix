import type { VoiceClip } from '@/audio/voice/types'

import earlyChar from './early-char.mp3'
import earlyCorrect from './early-correct.mp3'
import earlyLearnCharHao from './early-learn-char-hao.mp3'
import earlyLearnCharQi from './early-learn-char-qi.mp3'
import earlyLearnCharShen from './early-learn-char-shen.mp3'
import earlyLearnCharTi from './early-learn-char-ti.mp3'
import earlyLearnFinal from './early-learn-final.mp3'
import earlyLearnIntro from './early-learn-intro.mp3'
import earlyLearnSentence from './early-learn-sentence.mp3'
import earlyPlayDone from './early-play-done.mp3'
import earlyPlaySpeech from './early-play-speech.mp3'
import earlyPracticeListen from './early-practice-listen.mp3'
import earlyPracticePicture from './early-practice-picture.mp3'
import earlyPracticeShape from './early-practice-shape.mp3'
import earlyResult from './early-result.mp3'
import earlySpeakChar from './early-speak-char.mp3'
import earlySpeakSentence from './early-speak-sentence.mp3'
import earlySpeakTargetSentence from './early-speak-target-sentence.mp3'
import earlySpeakWord from './early-speak-word.mp3'
import earlyWordZaoshang from './early-word-zaoshang.mp3'
import earlyWriteDone from './early-write-done.mp3'
import earlyWriteSpeech from './early-write-speech.mp3'

/** 早字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'early-char',
    src: earlyChar,
    texts: ['早', '早。'],
  },
  {
    id: 'early-play-speech',
    src: earlyPlaySpeech,
    texts: ['天刚亮，小太阳还睡着呢！点一点闹钟、小鸟和朝阳，把清晨叫醒，跟着读一遍“早”。'],
  },
  {
    id: 'early-play-done',
    src: earlyPlayDone,
    texts: ['天亮啦！这就是早晨的“早”。'],
  },
  {
    id: 'early-learn-intro',
    src: earlyLearnIntro,
    texts: ['看一遍「早」怎么写。早，早晨的早。上面是个日字，先写一竖、横折，再写里面两横；下面是个十字，先写一横，最后一竖。太阳出来得早，就是早。'],
  },
  {
    id: 'early-learn-char-qi',
    src: earlyLearnCharQi,
    texts: ['起', '起。'],
  },
  {
    id: 'early-learn-char-shen',
    src: earlyLearnCharShen,
    texts: ['身', '身。'],
  },
  {
    id: 'early-learn-char-ti',
    src: earlyLearnCharTi,
    texts: ['体', '体。'],
  },
  {
    id: 'early-learn-char-hao',
    src: earlyLearnCharHao,
    texts: ['好', '好。'],
  },
  {
    id: 'early-learn-sentence',
    src: earlyLearnSentence,
    texts: ['记住这句话：早起身体好。'],
  },
  {
    id: 'early-learn-final',
    src: earlyLearnFinal,
    texts: ['好。早起身体好！拼好啦！'],
  },
  {
    id: 'early-word-zaoshang',
    src: earlyWordZaoshang,
    texts: ['早上'],
  },
  {
    id: 'early-practice-listen',
    src: earlyPracticeListen,
    texts: ['听一听：早晨的“早”字。请把它找出来。'],
  },
  {
    id: 'early-practice-picture',
    src: earlyPracticePicture,
    texts: ['这是清晨刚升起的太阳。请找出“早”字。'],
  },
  {
    id: 'early-practice-shape',
    src: earlyPracticeShape,
    texts: ['看字形：上面一个日，下面一个十。哪个是“早”字？'],
  },
  {
    id: 'early-correct',
    src: earlyCorrect,
    texts: ['答对了，这是「早」字。'],
  },
  {
    id: 'early-write-speech',
    src: earlyWriteSpeech,
    texts: ['记住早晨的“早”：先写上面日字的一竖，再写横折，然后写里面两横；接着写下面十字的一横，最后一竖。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'early-write-done',
    src: earlyWriteDone,
    texts: ['「早」写出来了'],
  },
  {
    id: 'early-speak-char',
    src: earlySpeakChar,
    texts: ['请说 早。', '请说 早'],
  },
  {
    id: 'early-speak-word',
    src: earlySpeakWord,
    texts: ['请说 早上。', '请说 早上'],
  },
  {
    id: 'early-speak-sentence',
    src: earlySpeakSentence,
    texts: ['请说 早起身体好。', '请说 早起身体好'],
  },
  {
    id: 'early-speak-target-sentence',
    src: earlySpeakTargetSentence,
    texts: ['早起身体好。', '早起身体好'],
  },
  {
    id: 'early-result',
    src: earlyResult,
    texts: ['太棒了！你已经认识早晨的“早”字，还会读早上啦！'],
  },
]

export default voiceClips
