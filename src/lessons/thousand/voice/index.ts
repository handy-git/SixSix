import type { VoiceClip } from '@/audio/voice/types'

import thousandChar from './thousand-char.mp3'
import thousandCorrect from './thousand-correct.mp3'
import thousandLearnCharDang from './thousand-learn-char-dang.mp3'
import thousandLearnCharDe from './thousand-learn-char-de.mp3'
import thousandLearnCharGao from './thousand-learn-char-gao.mp3'
import thousandLearnCharQiu from './thousand-learn-char-qiu.mp3'
import thousandLearnFinal from './thousand-learn-final.mp3'
import thousandLearnIntro from './thousand-learn-intro.mp3'
import thousandLearnSentence from './thousand-learn-sentence.mp3'
import thousandPlayDone from './thousand-play-done.mp3'
import thousandPlaySpeech from './thousand-play-speech.mp3'
import thousandPracticeListen from './thousand-practice-listen.mp3'
import thousandPracticePicture from './thousand-practice-picture.mp3'
import thousandPracticeShape from './thousand-practice-shape.mp3'
import thousandResult from './thousand-result.mp3'
import thousandSpeakChar from './thousand-speak-char.mp3'
import thousandSpeakSentence from './thousand-speak-sentence.mp3'
import thousandSpeakTargetSentence from './thousand-speak-target-sentence.mp3'
import thousandSpeakWord from './thousand-speak-word.mp3'
import thousandWordQiuqian from './thousand-word-qiuqian.mp3'
import thousandWriteDone from './thousand-write-done.mp3'
import thousandWriteSpeech from './thousand-write-speech.mp3'

/** 千字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'thousand-char',
    src: thousandChar,
    texts: ['千', '千。'],
  },
  {
    id: 'thousand-play-speech',
    src: thousandPlaySpeech,
    texts: ['小狐狸坐在秋千上啦！点一点秋千，把它推一推，跟着读一遍“千”。'],
  },
  {
    id: 'thousand-play-done',
    src: thousandPlayDone,
    texts: ['秋千荡得高高的！这就是秋千的“千”。'],
  },
  {
    id: 'thousand-learn-intro',
    src: thousandLearnIntro,
    texts: ['看一遍「千」怎么写。千，秋千的千。先写一撇，再写一横，最后一竖立在中间。'],
  },
  {
    id: 'thousand-learn-char-qiu',
    src: thousandLearnCharQiu,
    texts: ['秋', '秋。'],
  },
  {
    id: 'thousand-learn-char-dang',
    src: thousandLearnCharDang,
    texts: ['荡', '荡。'],
  },
  {
    id: 'thousand-learn-char-de',
    src: thousandLearnCharDe,
    texts: ['得', '得。'],
  },
  {
    id: 'thousand-learn-char-gao',
    src: thousandLearnCharGao,
    texts: ['高', '高。'],
  },
  {
    id: 'thousand-learn-sentence',
    src: thousandLearnSentence,
    texts: ['记住这句话：秋千荡得高。'],
  },
  {
    id: 'thousand-learn-final',
    src: thousandLearnFinal,
    texts: ['高。秋千荡得高！拼好啦！'],
  },
  {
    id: 'thousand-word-qiuqian',
    src: thousandWordQiuqian,
    texts: ['秋千'],
  },
  {
    id: 'thousand-practice-listen',
    src: thousandPracticeListen,
    texts: ['听一听：秋千的“千”字。请把它找出来。'],
  },
  {
    id: 'thousand-practice-picture',
    src: thousandPracticePicture,
    texts: ['这是公园里的小秋千。请找出“千”字。'],
  },
  {
    id: 'thousand-practice-shape',
    src: thousandPracticeShape,
    texts: ['看字形：一撇一横，中间一竖立起来。哪个是“千”字？'],
  },
  {
    id: 'thousand-correct',
    src: thousandCorrect,
    texts: ['答对了，这是「千」字。'],
  },
  {
    id: 'thousand-write-speech',
    src: thousandWriteSpeech,
    texts: ['记住秋千的“千”：先写一撇，再写一横，最后中间一竖。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'thousand-write-done',
    src: thousandWriteDone,
    texts: ['「千」写出来了'],
  },
  {
    id: 'thousand-speak-char',
    src: thousandSpeakChar,
    texts: ['请说 千。', '请说 千'],
  },
  {
    id: 'thousand-speak-word',
    src: thousandSpeakWord,
    texts: ['请说 秋千。', '请说 秋千'],
  },
  {
    id: 'thousand-speak-sentence',
    src: thousandSpeakSentence,
    texts: ['请说 秋千荡得高。', '请说 秋千荡得高'],
  },
  {
    id: 'thousand-speak-target-sentence',
    src: thousandSpeakTargetSentence,
    texts: ['秋千荡得高。', '秋千荡得高'],
  },
  {
    id: 'thousand-result',
    src: thousandResult,
    texts: ['太棒了！你已经认识秋千的“千”字，还会读秋千啦！'],
  },
]

export default voiceClips
