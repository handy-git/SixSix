import type { VoiceClip } from '@/audio/voice/types'

import sunChar from './sun-char.mp3'
import sunCorrect from './sun-correct.mp3'
import sunLearnCharChu from './sun-learn-char-chu.mp3'
import sunLearnCharDong from './sun-learn-char-dong.mp3'
import sunLearnCharFang from './sun-learn-char-fang.mp3'
import sunLearnCharHong from './sun-learn-char-hong.mp3'
import sunLearnFinal from './sun-learn-final.mp3'
import sunLearnIntro from './sun-learn-intro.mp3'
import sunLearnSentence from './sun-learn-sentence.mp3'
import sunPlayDone from './sun-play-done.mp3'
import sunPlaySpeech from './sun-play-speech.mp3'
import sunPracticeListen from './sun-practice-listen.mp3'
import sunPracticePicture from './sun-practice-picture.mp3'
import sunPracticeShape from './sun-practice-shape.mp3'
import sunResult from './sun-result.mp3'
import sunSpeakChar from './sun-speak-char.mp3'
import sunSpeakSentence from './sun-speak-sentence.mp3'
import sunSpeakTargetSentence from './sun-speak-target-sentence.mp3'
import sunSpeakWord from './sun-speak-word.mp3'
import sunWordRichu from './sun-word-richu.mp3'
import sunWriteDone from './sun-write-done.mp3'
import sunWriteSpeech from './sun-write-speech.mp3'

/** 日字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'sun-char',
    src: sunChar,
    texts: ['日', '日。'],
  },
  {
    id: 'sun-play-speech',
    src: sunPlaySpeech,
    texts: ['太阳公公还躲在山后面呢！点一点绕着太阳的霞光，让它慢慢升起来，跟着读一遍“日”。'],
  },
  {
    id: 'sun-play-done',
    src: sunPlayDone,
    texts: ['太阳升起来啦！这就是日出的“日”。'],
  },
  {
    id: 'sun-learn-intro',
    src: sunLearnIntro,
    texts: ['看一遍「日」怎么写。日，太阳的日。先写左边一竖，再写横折，然后里面一横，最后底下一横，方方的一个小日子。'],
  },
  {
    id: 'sun-learn-char-chu',
    src: sunLearnCharChu,
    texts: ['出', '出。'],
  },
  {
    id: 'sun-learn-char-dong',
    src: sunLearnCharDong,
    texts: ['东', '东。'],
  },
  {
    id: 'sun-learn-char-fang',
    src: sunLearnCharFang,
    texts: ['方', '方。'],
  },
  {
    id: 'sun-learn-char-hong',
    src: sunLearnCharHong,
    texts: ['红', '红。'],
  },
  {
    id: 'sun-learn-sentence',
    src: sunLearnSentence,
    texts: ['记住这句话：日出东方红。'],
  },
  {
    id: 'sun-learn-final',
    src: sunLearnFinal,
    texts: ['红。日出东方红！拼好啦！'],
  },
  {
    id: 'sun-word-richu',
    src: sunWordRichu,
    texts: ['日出'],
  },
  {
    id: 'sun-practice-listen',
    src: sunPracticeListen,
    texts: ['听一听：日出的“日”字。请把它找出来。'],
  },
  {
    id: 'sun-practice-picture',
    src: sunPracticePicture,
    texts: ['这是天上红红的太阳。请找出“日”字。'],
  },
  {
    id: 'sun-practice-shape',
    src: sunPracticeShape,
    texts: ['看字形：方方的小日子，里面藏着一横。哪个是“日”字？'],
  },
  {
    id: 'sun-correct',
    src: sunCorrect,
    texts: ['答对了，这是「日」字。'],
  },
  {
    id: 'sun-write-speech',
    src: sunWriteSpeech,
    texts: ['记住太阳的“日”：先写左边一竖，再写横折，然后写里面一横，最后写底下一横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'sun-write-done',
    src: sunWriteDone,
    texts: ['「日」写出来了'],
  },
  {
    id: 'sun-speak-char',
    src: sunSpeakChar,
    texts: ['请说 日。', '请说 日'],
  },
  {
    id: 'sun-speak-word',
    src: sunSpeakWord,
    texts: ['请说 日出。', '请说 日出'],
  },
  {
    id: 'sun-speak-sentence',
    src: sunSpeakSentence,
    texts: ['请说 日出东方红。', '请说 日出东方红'],
  },
  {
    id: 'sun-speak-target-sentence',
    src: sunSpeakTargetSentence,
    texts: ['日出东方红。', '日出东方红'],
  },
  {
    id: 'sun-result',
    src: sunResult,
    texts: ['太棒了！你已经认识太阳的“日”字，还会读日出啦！'],
  },
]

export default voiceClips
