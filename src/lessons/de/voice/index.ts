import type { VoiceClip } from '@/audio/voice/types'

import deChar from './de-char.mp3'
import deCorrect from './de-correct.mp3'
import deLearnCharBao from './de-learn-char-bao.mp3'
import deLearnCharShu from './de-learn-char-shu.mp3'
import deLearnCharWo from './de-learn-char-wo.mp3'
import deLearnCharXiao from './de-learn-char-xiao.mp3'
import deLearnFinal from './de-learn-final.mp3'
import deLearnIntro from './de-learn-intro.mp3'
import deLearnSentence from './de-learn-sentence.mp3'
import dePlayDone from './de-play-done.mp3'
import dePlaySpeech from './de-play-speech.mp3'
import dePracticeListen from './de-practice-listen.mp3'
import dePracticePicture from './de-practice-picture.mp3'
import dePracticeShape from './de-practice-shape.mp3'
import deResult from './de-result.mp3'
import deSpeakChar from './de-speak-char.mp3'
import deSpeakSentence from './de-speak-sentence.mp3'
import deSpeakTargetSentence from './de-speak-target-sentence.mp3'
import deSpeakWord from './de-speak-word.mp3'
import deWordWode from './de-word-wode.mp3'
import deWriteDone from './de-write-done.mp3'
import deWriteSpeech from './de-write-speech.mp3'

/** 「的」字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'de-char',
    src: deChar,
    texts: ['的', '的。'],
  },
  {
    id: 'de-play-speech',
    src: dePlaySpeech,
    texts: ['草地上的小动物找不到自己的东西啦。点一点，把东西送到小动物身边吧！'],
  },
  {
    id: 'de-play-done',
    src: dePlayDone,
    texts: ['都送到啦！胡萝卜是小兔的，小鱼是小猫的，这就是“的”字。'],
  },
  {
    id: 'de-learn-intro',
    src: deLearnIntro,
    texts: ['看一遍「的」怎么写。的，我的“的”。左边是白字旁，右边是勺。'],
  },
  {
    id: 'de-learn-sentence',
    src: deLearnSentence,
    texts: ['记住这句话：我的小书包。'],
  },
  {
    id: 'de-learn-char-wo',
    src: deLearnCharWo,
    texts: ['我', '我。'],
  },
  {
    id: 'de-learn-char-xiao',
    src: deLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'de-learn-char-shu',
    src: deLearnCharShu,
    texts: ['书', '书。'],
  },
  {
    id: 'de-learn-char-bao',
    src: deLearnCharBao,
    texts: ['包', '包。'],
  },
  {
    id: 'de-learn-final',
    src: deLearnFinal,
    texts: ['包。我的小书包！拼好啦！'],
  },
  {
    id: 'de-word-wode',
    src: deWordWode,
    texts: ['我的'],
  },
  {
    id: 'de-practice-listen',
    src: dePracticeListen,
    texts: ['听一听，这是轻声 de。请把「的」字找出来。'],
  },
  {
    id: 'de-practice-picture',
    src: dePracticePicture,
    texts: ['这是我的小书包。请找出“的”字。'],
  },
  {
    id: 'de-practice-shape',
    src: dePracticeShape,
    texts: ['看字形：左边是白，右边是勺。哪个是“的”字？'],
  },
  {
    id: 'de-correct',
    src: deCorrect,
    texts: ['答对了，这是「的」字。'],
  },
  {
    id: 'de-write-speech',
    src: deWriteSpeech,
    texts: ['记住我的“的”：左边是白，右边是勺。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'de-write-done',
    src: deWriteDone,
    texts: ['「的」写出来了'],
  },
  {
    id: 'de-speak-char',
    src: deSpeakChar,
    texts: ['请说 的。', '请说 的'],
  },
  {
    id: 'de-speak-word',
    src: deSpeakWord,
    texts: ['请说 我的。', '请说 我的'],
  },
  {
    id: 'de-speak-sentence',
    src: deSpeakSentence,
    texts: ['请说 我的小书包。', '请说 我的小书包'],
  },
  {
    id: 'de-speak-target-sentence',
    src: deSpeakTargetSentence,
    texts: ['我的小书包。', '我的小书包'],
  },
  {
    id: 'de-result',
    src: deResult,
    texts: ['太棒了！你已经认识了“的”字，还会说我的啦！'],
  },
]

export default voiceClips
