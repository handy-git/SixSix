import type { VoiceClip } from '@/audio/voice/types'

import whiteChar from './white-char.mp3'
import whiteCorrect from './white-correct.mp3'
import whiteLearnCharDe from './white-learn-char-de.mp3'
import whiteLearnCharDuo from './white-learn-char-duo.mp3'
import whiteLearnCharYun from './white-learn-char-yun.mp3'
import whiteLearnFinal from './white-learn-final.mp3'
import whiteLearnIntro from './white-learn-intro.mp3'
import whiteLearnSentence from './white-learn-sentence.mp3'
import whitePlayDone from './white-play-done.mp3'
import whitePlaySpeech from './white-play-speech.mp3'
import whitePracticeListen from './white-practice-listen.mp3'
import whitePracticePicture from './white-practice-picture.mp3'
import whitePracticeShape from './white-practice-shape.mp3'
import whiteResult from './white-result.mp3'
import whiteSpeakChar from './white-speak-char.mp3'
import whiteSpeakSentence from './white-speak-sentence.mp3'
import whiteSpeakTargetSentence from './white-speak-target-sentence.mp3'
import whiteSpeakWord from './white-speak-word.mp3'
import whiteWordBaiyun from './white-word-baiyun.mp3'
import whiteWriteDone from './white-write-done.mp3'
import whiteWriteSpeech from './white-write-speech.mp3'

/** 白字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'white-char',
    src: whiteChar,
    texts: ['白', '白。'],
  },
  {
    id: 'white-play-speech',
    src: whitePlaySpeech,
    texts: ['天上飘着几朵灰云！点一点把它们擦得白白的，跟着读一遍“白”。'],
  },
  {
    id: 'white-play-done',
    src: whitePlayDone,
    texts: ['云朵都变得白白的啦！这就是白云的“白”。'],
  },
  {
    id: 'white-learn-intro',
    src: whiteLearnIntro,
    texts: ['看一遍「白」怎么写。白，白云的白。一撇在左边，一个方框围起来，里面两横排整齐。'],
  },
  {
    id: 'white-learn-char-de',
    src: whiteLearnCharDe,
    texts: ['的', '的。'],
  },
  {
    id: 'white-learn-char-yun',
    src: whiteLearnCharYun,
    texts: ['云', '云。'],
  },
  {
    id: 'white-learn-char-duo',
    src: whiteLearnCharDuo,
    texts: ['朵', '朵。'],
  },
  {
    id: 'white-learn-sentence',
    src: whiteLearnSentence,
    texts: ['记住这句话：白白的云朵。'],
  },
  {
    id: 'white-learn-final',
    src: whiteLearnFinal,
    texts: ['朵。白白的云朵！拼好啦！'],
  },
  {
    id: 'white-word-baiyun',
    src: whiteWordBaiyun,
    texts: ['白云'],
  },
  {
    id: 'white-practice-listen',
    src: whitePracticeListen,
    texts: ['听一听：白云的“白”字。请把它找出来。'],
  },
  {
    id: 'white-practice-picture',
    src: whitePracticePicture,
    texts: ['这是天上白白的云朵。请找出“白”字。'],
  },
  {
    id: 'white-practice-shape',
    src: whitePracticeShape,
    texts: ['看字形：左边一撇，一个方框，里面两横排整齐。哪个是“白”字？'],
  },
  {
    id: 'white-correct',
    src: whiteCorrect,
    texts: ['答对了，这是「白」字。'],
  },
  {
    id: 'white-write-speech',
    src: whiteWriteSpeech,
    texts: ['记住白云的“白”：先写左边一撇，再写竖和横折围成方框，最后写里面两横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'white-write-done',
    src: whiteWriteDone,
    texts: ['「白」写出来了'],
  },
  {
    id: 'white-speak-char',
    src: whiteSpeakChar,
    texts: ['请说 白。', '请说 白'],
  },
  {
    id: 'white-speak-word',
    src: whiteSpeakWord,
    texts: ['请说 白云。', '请说 白云'],
  },
  {
    id: 'white-speak-sentence',
    src: whiteSpeakSentence,
    texts: ['请说 白白的云朵。', '请说 白白的云朵'],
  },
  {
    id: 'white-speak-target-sentence',
    src: whiteSpeakTargetSentence,
    texts: ['白白的云朵。', '白白的云朵'],
  },
  {
    id: 'white-result',
    src: whiteResult,
    texts: ['太棒了！你已经认识白云的“白”字，还会读白云啦！'],
  },
]

export default voiceClips
