import type { VoiceClip } from '@/audio/voice/types'

import insectChar from './insect-char.mp3'
import insectCorrect from './insect-correct.mp3'
import insectLearnCharPa from './insect-learn-char-pa.mp3'
import insectLearnCharXiao from './insect-learn-char-xiao.mp3'
import insectLearnCharYa from './insect-learn-char-ya.mp3'
import insectLearnFinal from './insect-learn-final.mp3'
import insectLearnIntro from './insect-learn-intro.mp3'
import insectLearnSentence from './insect-learn-sentence.mp3'
import insectPlayDone from './insect-play-done.mp3'
import insectPlaySpeech from './insect-play-speech.mp3'
import insectPracticeListen from './insect-practice-listen.mp3'
import insectPracticePicture from './insect-practice-picture.mp3'
import insectPracticeShape from './insect-practice-shape.mp3'
import insectResult from './insect-result.mp3'
import insectSpeakChar from './insect-speak-char.mp3'
import insectSpeakSentence from './insect-speak-sentence.mp3'
import insectSpeakTargetSentence from './insect-speak-target-sentence.mp3'
import insectSpeakWord from './insect-speak-word.mp3'
import insectWordChongzi from './insect-word-chongzi.mp3'
import insectWriteDone from './insect-write-done.mp3'
import insectWriteSpeech from './insect-write-speech.mp3'

/** 虫字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'insect-char',
    src: insectChar,
    texts: ['虫', '虫。'],
  },
  {
    id: 'insect-play-speech',
    src: insectPlaySpeech,
    texts: ['草地上藏着三只小虫子呢！点一点小叶子，把小虫子找出来，跟着读一遍“虫”。'],
  },
  {
    id: 'insect-play-done',
    src: insectPlayDone,
    texts: ['三只小虫子都出来啦！这就是小虫子的“虫”。'],
  },
  {
    id: 'insect-learn-intro',
    src: insectLearnIntro,
    texts: ['看一遍「虫」怎么写。虫，小虫子的虫。先写中间一竖，再写横折，然后一横，接着一竖，再一提，最后上面一点。'],
  },
  {
    id: 'insect-learn-char-xiao',
    src: insectLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'insect-learn-char-pa',
    src: insectLearnCharPa,
    texts: ['爬', '爬。'],
  },
  {
    id: 'insect-learn-char-ya',
    src: insectLearnCharYa,
    texts: ['呀', '呀。'],
  },
  {
    id: 'insect-learn-sentence',
    src: insectLearnSentence,
    texts: ['记住这句话：小虫爬呀爬。'],
  },
  {
    id: 'insect-learn-final',
    src: insectLearnFinal,
    texts: ['爬。小虫爬呀爬！拼好啦！'],
  },
  {
    id: 'insect-word-chongzi',
    src: insectWordChongzi,
    texts: ['虫子'],
  },
  {
    id: 'insect-practice-listen',
    src: insectPracticeListen,
    texts: ['听一听：小虫子的“虫”字。请把它找出来。'],
  },
  {
    id: 'insect-practice-picture',
    src: insectPracticePicture,
    texts: ['这是草地上慢慢爬的小虫子。请找出“虫”字。'],
  },
  {
    id: 'insect-practice-shape',
    src: insectPracticeShape,
    texts: ['看字形：一条竖虫子，头上一点小触角。哪个是“虫”字？'],
  },
  {
    id: 'insect-correct',
    src: insectCorrect,
    texts: ['答对了，这是「虫」字。'],
  },
  {
    id: 'insect-write-speech',
    src: insectWriteSpeech,
    texts: ['记住小虫子的“虫”：先写中间一竖，再写横折，然后一横，接着一竖，再一提，最后上面一点。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'insect-write-done',
    src: insectWriteDone,
    texts: ['「虫」写出来了'],
  },
  {
    id: 'insect-speak-char',
    src: insectSpeakChar,
    texts: ['请说 虫。', '请说 虫'],
  },
  {
    id: 'insect-speak-word',
    src: insectSpeakWord,
    texts: ['请说 虫子。', '请说 虫子'],
  },
  {
    id: 'insect-speak-sentence',
    src: insectSpeakSentence,
    texts: ['请说 小虫爬呀爬。', '请说 小虫爬呀爬'],
  },
  {
    id: 'insect-speak-target-sentence',
    src: insectSpeakTargetSentence,
    texts: ['小虫爬呀爬。', '小虫爬呀爬'],
  },
  {
    id: 'insect-result',
    src: insectResult,
    texts: ['太棒了！你已经认识小虫子的“虫”字，还会读虫子啦！'],
  },
]

export default voiceClips
