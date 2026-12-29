import type { VoiceClip } from '@/audio/voice/types'

import oneChar from './one-char.mp3'
import oneCorrect from './one-correct.mp3'
import oneLearnCharJing from './one-learn-char-jing.mp3'
import oneLearnCharKe from './one-learn-char-ke.mp3'
import oneLearnCharLiang from './one-learn-char-liang.mp3'
import oneLearnCharXing from './one-learn-char-xing.mp3'
import oneLearnFinal from './one-learn-final.mp3'
import oneLearnIntro from './one-learn-intro.mp3'
import oneLearnSentence from './one-learn-sentence.mp3'
import onePlayDone from './one-play-done.mp3'
import onePlaySpeech from './one-play-speech.mp3'
import onePracticeListen from './one-practice-listen.mp3'
import onePracticePicture from './one-practice-picture.mp3'
import onePracticeShape from './one-practice-shape.mp3'
import oneResult from './one-result.mp3'
import oneSpeakChar from './one-speak-char.mp3'
import oneSpeakSentence from './one-speak-sentence.mp3'
import oneSpeakTargetSentence from './one-speak-target-sentence.mp3'
import oneSpeakWord from './one-speak-word.mp3'
import oneWordYike from './one-word-yike.mp3'
import oneWriteDone from './one-write-done.mp3'
import oneWriteSpeech from './one-write-speech.mp3'

/** 一字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'one-char',
    src: oneChar,
    texts: ['一', '一。'],
  },
  {
    id: 'one-correct',
    src: oneCorrect,
    texts: ['答对了，这是「一」字。'],
  },
  {
    id: 'one-word-yike',
    src: oneWordYike,
    texts: ['一颗'],
  },
  {
    id: 'one-play-speech',
    src: onePlaySpeech,
    texts: ['夜空中有三颗小星星，点一点，把它们都点亮吧！'],
  },
  {
    id: 'one-play-done',
    src: onePlayDone,
    texts: ['三颗星星都亮啦！这就是数字一的“一”。'],
  },
  {
    id: 'one-learn-intro',
    src: oneLearnIntro,
    texts: ['看一遍「一」怎么写。一，一个的一。只有长长的一横，从左边写到右边。'],
  },
  {
    id: 'one-learn-char-ke',
    src: oneLearnCharKe,
    texts: ['颗', '颗。'],
  },
  {
    id: 'one-learn-char-xing',
    src: oneLearnCharXing,
    texts: ['星', '星。'],
  },
  {
    id: 'one-learn-char-liang',
    src: oneLearnCharLiang,
    texts: ['亮', '亮。'],
  },
  {
    id: 'one-learn-char-jing',
    src: oneLearnCharJing,
    texts: ['晶', '晶。'],
  },
  {
    id: 'one-learn-sentence',
    src: oneLearnSentence,
    texts: ['记住这句话：一颗星亮晶晶。'],
  },
  {
    id: 'one-learn-final',
    src: oneLearnFinal,
    texts: ['晶。一颗星亮晶晶！拼好啦！'],
  },
  {
    id: 'one-practice-listen',
    src: onePracticeListen,
    texts: ['听一听：数字一的“一”字。请把它找出来。'],
  },
  {
    id: 'one-practice-picture',
    src: onePracticePicture,
    texts: ['这是一颗小星星。请找出“一”字。'],
  },
  {
    id: 'one-practice-shape',
    src: onePracticeShape,
    texts: ['看字形：只有长长的一横，从左边写到右边。哪个是“一”字？'],
  },
  {
    id: 'one-write-speech',
    src: oneWriteSpeech,
    texts: ['记住数字一的“一”：只有一笔，长长的一横，从左边写到右边。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'one-write-done',
    src: oneWriteDone,
    texts: ['「一」写出来了'],
  },
  {
    id: 'one-speak-char',
    src: oneSpeakChar,
    texts: ['请说 一。', '请说 一'],
  },
  {
    id: 'one-speak-word',
    src: oneSpeakWord,
    texts: ['请说 一颗。', '请说 一颗'],
  },
  {
    id: 'one-speak-sentence',
    src: oneSpeakSentence,
    texts: ['请说 一颗星亮晶晶。', '请说 一颗星亮晶晶'],
  },
  {
    id: 'one-speak-target-sentence',
    src: oneSpeakTargetSentence,
    texts: ['一颗星亮晶晶。', '一颗星亮晶晶'],
  },
  {
    id: 'one-result',
    src: oneResult,
    texts: ['太棒了！你已经认识了数字一的“一”字，还会读一颗啦！'],
  },
]

export default voiceClips
