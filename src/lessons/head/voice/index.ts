import type { VoiceClip } from '@/audio/voice/types'

import headChar from './head-char.mp3'
import headCorrect from './head-correct.mp3'
import headLearnCharDian from './head-learn-char-dian.mp3'
import headLearnCharHu from './head-learn-char-hu.mp3'
import headLearnCharLi from './head-learn-char-li.mp3'
import headLearnCharXiao from './head-learn-char-xiao.mp3'
import headLearnFinal from './head-learn-final.mp3'
import headLearnIntro from './head-learn-intro.mp3'
import headLearnSentence from './head-learn-sentence.mp3'
import headPlayDone from './head-play-done.mp3'
import headPlaySpeech from './head-play-speech.mp3'
import headPracticeListen from './head-practice-listen.mp3'
import headPracticePicture from './head-practice-picture.mp3'
import headPracticeShape from './head-practice-shape.mp3'
import headResult from './head-result.mp3'
import headSpeakChar from './head-speak-char.mp3'
import headSpeakSentence from './head-speak-sentence.mp3'
import headSpeakTargetSentence from './head-speak-target-sentence.mp3'
import headSpeakWord from './head-speak-word.mp3'
import headWord from './head-word.mp3'
import headWriteDone from './head-write-done.mp3'
import headWriteSpeech from './head-write-speech.mp3'

/** 头字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'head-char',
    src: headChar,
    texts: ['头', '头。'],
  },
  {
    id: 'head-correct',
    src: headCorrect,
    texts: ['答对了，这是「头」字。'],
  },
  {
    id: 'head-word',
    src: headWord,
    texts: ['头发'],
  },
  {
    id: 'head-play-speech',
    src: headPlaySpeech,
    texts: ['小动物点点头啦！点一点小动物，它就会点点头，跟着读一遍「头」。'],
  },
  {
    id: 'head-play-done',
    src: headPlayDone,
    texts: ['小动物都点头啦！这就是点头的头。'],
  },
  {
    id: 'head-learn-intro',
    src: headLearnIntro,
    texts: ['看一遍「头」怎么写。头，点头的头。上面是两点，下面是大。'],
  },
  {
    id: 'head-learn-char-xiao',
    src: headLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'head-learn-char-hu',
    src: headLearnCharHu,
    texts: ['狐', '狐。'],
  },
  {
    id: 'head-learn-char-li',
    src: headLearnCharLi,
    texts: ['狸', '狸。'],
  },
  {
    id: 'head-learn-char-dian',
    src: headLearnCharDian,
    texts: ['点', '点。'],
  },
  {
    id: 'head-learn-sentence',
    src: headLearnSentence,
    texts: ['记住这句话：小狐狸点点头。'],
  },
  {
    id: 'head-learn-final',
    src: headLearnFinal,
    texts: ['头。小狐狸点点头！拼好啦！'],
  },
  {
    id: 'head-practice-listen',
    src: headPracticeListen,
    texts: ['听一听：点头的“头”字。请把它找出来。'],
  },
  {
    id: 'head-practice-picture',
    src: headPracticePicture,
    texts: ['这是小动物的头。请找出“头”字。'],
  },
  {
    id: 'head-practice-shape',
    src: headPracticeShape,
    texts: ['看字形：两点加个大。哪个是“头”字？'],
  },
  {
    id: 'head-write-speech',
    src: headWriteSpeech,
    texts: ['记住点头的“头”：先写两点，再写横、撇，最后写一点。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'head-write-done',
    src: headWriteDone,
    texts: ['「头」写出来了'],
  },
  {
    id: 'head-speak-char',
    src: headSpeakChar,
    texts: ['请说 头。', '请说 头'],
  },
  {
    id: 'head-speak-word',
    src: headSpeakWord,
    texts: ['请说 头发。', '请说 头发'],
  },
  {
    id: 'head-speak-sentence',
    src: headSpeakSentence,
    texts: ['请说 小狐狸点点头。', '请说 小狐狸点点头'],
  },
  {
    id: 'head-speak-target-sentence',
    src: headSpeakTargetSentence,
    texts: ['小狐狸点点头。', '小狐狸点点头'],
  },
  {
    id: 'head-result',
    src: headResult,
    texts: ['太棒了！你已经认识了点头的“头”字，还会说头发啦！'],
  },
]

export default voiceClips
