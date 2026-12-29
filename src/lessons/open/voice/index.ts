import type { VoiceClip } from '@/audio/voice/types'

import openChar from './open-char.mp3'
import openCorrect from './open-correct.mp3'
import openWordKaihua from './open-word-kaihua.mp3'
import openPlaySpeech from './open-play-speech.mp3'
import openPlayDone from './open-play-done.mp3'
import openLearnIntro from './open-learn-intro.mp3'
import openLearnCharHua from './open-learn-char-hua.mp3'
import openLearnCharEr from './open-learn-char-er.mp3'
import openLearnCharLe from './open-learn-char-le.mp3'
import openLearnSentence from './open-learn-sentence.mp3'
import openLearnFinal from './open-learn-final.mp3'
import openPracticeListen from './open-practice-listen.mp3'
import openPracticePicture from './open-practice-picture.mp3'
import openPracticeShape from './open-practice-shape.mp3'
import openWriteSpeech from './open-write-speech.mp3'
import openWriteDone from './open-write-done.mp3'
import openSpeakChar from './open-speak-char.mp3'
import openSpeakWord from './open-speak-word.mp3'
import openSpeakSentence from './open-speak-sentence.mp3'
import openSpeakTargetSentence from './open-speak-target-sentence.mp3'
import openResult from './open-result.mp3'

/** 花朵开放字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'open-char',
    src: openChar,
    texts: ['开', '开。'],
  },
  {
    id: 'open-correct',
    src: openCorrect,
    texts: ['答对了，这是「开」字。'],
  },
  {
    id: 'open-word-kaihua',
    src: openWordKaihua,
    texts: ['开花'],
  },
  {
    id: 'open-play-speech',
    src: openPlaySpeech,
    texts: ['花园里的小花苞都合上啦。点一点花苞，让它们一朵朵开出来吧！'],
  },
  {
    id: 'open-play-done',
    src: openPlayDone,
    texts: ['花都开啦！这就是开花的开。'],
  },
  {
    id: 'open-learn-intro',
    src: openLearnIntro,
    texts: ['看一遍「开」怎么写。开，开花的开。先写两横，左边一撇，右边一竖。'],
  },
  {
    id: 'open-learn-char-hua',
    src: openLearnCharHua,
    texts: ['花', '花。'],
  },
  {
    id: 'open-learn-char-er',
    src: openLearnCharEr,
    texts: ['儿', '儿。'],
  },
  {
    id: 'open-learn-char-le',
    src: openLearnCharLe,
    texts: ['了', '了。'],
  },
  {
    id: 'open-learn-sentence',
    src: openLearnSentence,
    texts: ['记住这句话：花儿开了。'],
  },
  {
    id: 'open-learn-final',
    src: openLearnFinal,
    texts: ['了。花儿开了！拼好啦！'],
  },
  {
    id: 'open-practice-listen',
    src: openPracticeListen,
    texts: ['听一听：开花的“开”字。请把它找出来。'],
  },
  {
    id: 'open-practice-picture',
    src: openPracticePicture,
    texts: ['小花开放了，真好看。请找出开花的“开”字。'],
  },
  {
    id: 'open-practice-shape',
    src: openPracticeShape,
    texts: ['看字形：上面两横，左边一撇，右边一竖。哪个是开花的“开”字？'],
  },
  {
    id: 'open-write-speech',
    src: openWriteSpeech,
    texts: ['记住开花的“开”：先写两横，左边一撇，右边一竖。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'open-write-done',
    src: openWriteDone,
    texts: ['「开」写出来了'],
  },
  {
    id: 'open-speak-char',
    src: openSpeakChar,
    texts: ['请说 开。', '请说 开'],
  },
  {
    id: 'open-speak-word',
    src: openSpeakWord,
    texts: ['请说 开花。', '请说 开花'],
  },
  {
    id: 'open-speak-sentence',
    src: openSpeakSentence,
    texts: ['请说 花儿开了。', '请说 花儿开了'],
  },
  {
    id: 'open-speak-target-sentence',
    src: openSpeakTargetSentence,
    texts: ['花儿开了。', '花儿开了'],
  },
  {
    id: 'open-result',
    src: openResult,
    texts: ['太棒了！你已经认识了开花的“开”字，还会读开花啦！'],
  },
]

export default voiceClips
