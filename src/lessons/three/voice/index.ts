import type { VoiceClip } from '@/audio/voice/types'

import threeChar from './three-char.mp3'
import threeCorrect from './three-correct.mp3'
import threeLearnCharFei from './three-learn-char-fei.mp3'
import threeLearnCharNiao from './three-learn-char-niao.mp3'
import threeLearnCharXiao from './three-learn-char-xiao.mp3'
import threeLearnCharZhi from './three-learn-char-zhi.mp3'
import threeLearnFinal from './three-learn-final.mp3'
import threeLearnIntro from './three-learn-intro.mp3'
import threeLearnSentence from './three-learn-sentence.mp3'
import threePlayDone from './three-play-done.mp3'
import threePlaySpeech from './three-play-speech.mp3'
import threePracticeListen from './three-practice-listen.mp3'
import threePracticePicture from './three-practice-picture.mp3'
import threePracticeShape from './three-practice-shape.mp3'
import threeResult from './three-result.mp3'
import threeSpeakChar from './three-speak-char.mp3'
import threeSpeakSentence from './three-speak-sentence.mp3'
import threeSpeakTargetSentence from './three-speak-target-sentence.mp3'
import threeSpeakWord from './three-speak-word.mp3'
import threeWordSange from './three-word-sange.mp3'
import threeWriteDone from './three-write-done.mp3'
import threeWriteSpeech from './three-write-speech.mp3'

/** 三字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'three-char',
    src: threeChar,
    texts: ['三', '三。'],
  },
  {
    id: 'three-play-speech',
    src: threePlaySpeech,
    texts: ['天上飞来三只小鸟！点一点，让它们飞到树枝上排队站好。'],
  },
  {
    id: 'three-play-done',
    src: threePlayDone,
    texts: ['三只小鸟都站好啦！一二三四的三，就是这个三。'],
  },
  {
    id: 'three-learn-intro',
    src: threeLearnIntro,
    texts: ['看一遍「三」怎么写。三，一二三四的三。三横排整齐，上面短，中间稍短，下面最长。'],
  },
  {
    id: 'three-learn-char-zhi',
    src: threeLearnCharZhi,
    texts: ['只', '只。'],
  },
  {
    id: 'three-learn-char-xiao',
    src: threeLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'three-learn-char-niao',
    src: threeLearnCharNiao,
    texts: ['鸟', '鸟。'],
  },
  {
    id: 'three-learn-char-fei',
    src: threeLearnCharFei,
    texts: ['飞', '飞。'],
  },
  {
    id: 'three-learn-sentence',
    src: threeLearnSentence,
    texts: ['记住这句话：三只小鸟飞。'],
  },
  {
    id: 'three-learn-final',
    src: threeLearnFinal,
    texts: ['飞。三只小鸟飞！拼好啦！'],
  },
  {
    id: 'three-word-sange',
    src: threeWordSange,
    texts: ['三个'],
  },
  {
    id: 'three-practice-listen',
    src: threePracticeListen,
    texts: ['听一听：一二三四的“三”字。请把它找出来。'],
  },
  {
    id: 'three-practice-picture',
    src: threePracticePicture,
    texts: ['树枝上站着三只小鸟。请找出“三”字。'],
  },
  {
    id: 'three-practice-shape',
    src: threePracticeShape,
    texts: ['看字形：三横排整齐，上面短，下面最长。哪个是“三”字？'],
  },
  {
    id: 'three-correct',
    src: threeCorrect,
    texts: ['答对了，这是「三」字。'],
  },
  {
    id: 'three-write-speech',
    src: threeWriteSpeech,
    texts: ['记住一二三四的“三”：先写上面短横，再写中间横，最后写下面最长的横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'three-write-done',
    src: threeWriteDone,
    texts: ['「三」写出来了'],
  },
  {
    id: 'three-speak-char',
    src: threeSpeakChar,
    texts: ['请说 三。', '请说 三'],
  },
  {
    id: 'three-speak-word',
    src: threeSpeakWord,
    texts: ['请说 三个。', '请说 三个'],
  },
  {
    id: 'three-speak-sentence',
    src: threeSpeakSentence,
    texts: ['请说 三只小鸟飞。', '请说 三只小鸟飞'],
  },
  {
    id: 'three-speak-target-sentence',
    src: threeSpeakTargetSentence,
    texts: ['三只小鸟飞。', '三只小鸟飞'],
  },
  {
    id: 'three-result',
    src: threeResult,
    texts: ['太棒了！你已经认识一二三四的“三”字，还会读三个啦！'],
  },
]

export default voiceClips
