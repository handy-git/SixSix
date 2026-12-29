import type { VoiceClip } from '@/audio/voice/types'

import kingChar from './king-char.mp3'
import kingCorrect from './king-correct.mp3'
import kingLearnCharDa from './king-learn-char-da.mp3'
import kingLearnCharHu from './king-learn-char-hu.mp3'
import kingLearnCharLao from './king-learn-char-lao.mp3'
import kingLearnCharShi from './king-learn-char-shi.mp3'
import kingLearnFinal from './king-learn-final.mp3'
import kingLearnIntro from './king-learn-intro.mp3'
import kingLearnSentence from './king-learn-sentence.mp3'
import kingPlayDone from './king-play-done.mp3'
import kingPlaySpeech from './king-play-speech.mp3'
import kingPracticeListen from './king-practice-listen.mp3'
import kingPracticePicture from './king-practice-picture.mp3'
import kingPracticeShape from './king-practice-shape.mp3'
import kingResult from './king-result.mp3'
import kingSpeakChar from './king-speak-char.mp3'
import kingSpeakSentence from './king-speak-sentence.mp3'
import kingSpeakTargetSentence from './king-speak-target-sentence.mp3'
import kingSpeakWord from './king-speak-word.mp3'
import kingWord from './king-word.mp3'
import kingWriteDone from './king-write-done.mp3'
import kingWriteSpeech from './king-write-speech.mp3'

/** 大王字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'king-char',
    src: kingChar,
    texts: ['王', '王。'],
  },
  {
    id: 'king-correct',
    src: kingCorrect,
    texts: ['答对了，这是「王」字。'],
  },
  {
    id: 'king-word',
    src: kingWord,
    texts: ['大王'],
  },
  {
    id: 'king-play-speech',
    src: kingPlaySpeech,
    texts: ['森林里的老虎大王要出门啦！点一点地上的宝石，把它们镶到大王的王冠上，跟着读一遍「王」。'],
  },
  {
    id: 'king-play-done',
    src: kingPlayDone,
    texts: ['王冠戴好啦！老虎是森林里的大王，这就是大王的「王」。'],
  },
  {
    id: 'king-learn-intro',
    src: kingLearnIntro,
    texts: ['看一遍「王」怎么写。王，大王的王。三横一竖，上面两横短，下面一横长，竖画写在中间。'],
  },
  {
    id: 'king-learn-char-lao',
    src: kingLearnCharLao,
    texts: ['老', '老。'],
  },
  {
    id: 'king-learn-char-hu',
    src: kingLearnCharHu,
    texts: ['虎', '虎。'],
  },
  {
    id: 'king-learn-char-shi',
    src: kingLearnCharShi,
    texts: ['是', '是。'],
  },
  {
    id: 'king-learn-char-da',
    src: kingLearnCharDa,
    texts: ['大', '大。'],
  },
  {
    id: 'king-learn-sentence',
    src: kingLearnSentence,
    texts: ['记住这句话：老虎是大王。'],
  },
  {
    id: 'king-learn-final',
    src: kingLearnFinal,
    texts: ['王。老虎是大王！拼好啦！'],
  },
  {
    id: 'king-practice-listen',
    src: kingPracticeListen,
    texts: ['听一听：大王的“王”字。请把它找出来。'],
  },
  {
    id: 'king-practice-picture',
    src: kingPracticePicture,
    texts: ['这是森林里的老虎大王。请找出大王的“王”字。'],
  },
  {
    id: 'king-practice-shape',
    src: kingPracticeShape,
    texts: ['看字形：三横一竖，竖画立在中间。哪个是大王的“王”字？'],
  },
  {
    id: 'king-write-speech',
    src: kingWriteSpeech,
    texts: ['记住大王的“王”：先写上面两横，再写中间一竖，最后写下面最长的一横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'king-write-done',
    src: kingWriteDone,
    texts: ['「王」写出来了'],
  },
  {
    id: 'king-speak-char',
    src: kingSpeakChar,
    texts: ['请说 王。', '请说 王'],
  },
  {
    id: 'king-speak-word',
    src: kingSpeakWord,
    texts: ['请说 大王。', '请说 大王'],
  },
  {
    id: 'king-speak-sentence',
    src: kingSpeakSentence,
    texts: ['请说 老虎是大王。', '请说 老虎是大王'],
  },
  {
    id: 'king-speak-target-sentence',
    src: kingSpeakTargetSentence,
    texts: ['老虎是大王。', '老虎是大王'],
  },
  {
    id: 'king-result',
    src: kingResult,
    texts: ['太棒了！你已经认识了大王的“王”字，还会读大王啦！'],
  },
]

export default voiceClips
