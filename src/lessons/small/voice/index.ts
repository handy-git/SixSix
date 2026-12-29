import type { VoiceClip } from '@/audio/voice/types'

import smallChar from './small-char.mp3'
import smallCorrect from './small-correct.mp3'
import smallLearnCharJiao from './small-learn-char-jiao.mp3'
import smallLearnCharMao from './small-learn-char-mao.mp3'
import smallLearnCharMiao from './small-learn-char-miao.mp3'
import smallLearnFinal from './small-learn-final.mp3'
import smallLearnIntro from './small-learn-intro.mp3'
import smallLearnSentence from './small-learn-sentence.mp3'
import smallPlayDone from './small-play-done.mp3'
import smallPlaySpeech from './small-play-speech.mp3'
import smallPracticeListen from './small-practice-listen.mp3'
import smallPracticePicture from './small-practice-picture.mp3'
import smallPracticeShape from './small-practice-shape.mp3'
import smallResult from './small-result.mp3'
import smallSpeakChar from './small-speak-char.mp3'
import smallSpeakSentence from './small-speak-sentence.mp3'
import smallSpeakTargetSentence from './small-speak-target-sentence.mp3'
import smallSpeakWord from './small-speak-word.mp3'
import smallWordMao from './small-word-mao.mp3'
import smallWriteDone from './small-write-done.mp3'
import smallWriteSpeech from './small-write-speech.mp3'

/** 小猫咪主题「小」字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'small-char',
    src: smallChar,
    texts: ['小', '小。'],
  },
  {
    id: 'small-correct',
    src: smallCorrect,
    texts: ['答对了，这是「小」字。'],
  },
  {
    id: 'small-word-mao',
    src: smallWordMao,
    texts: ['小猫'],
  },
  {
    id: 'small-play-speech',
    src: smallPlaySpeech,
    texts: ['三只小猫咪躲在绒球后面啦！点一下绒球，把小猫咪找出来吧！'],
  },
  {
    id: 'small-play-done',
    src: smallPlayDone,
    texts: ['三只小猫咪都找到啦！这就是大小的“小”。'],
  },
  {
    id: 'small-learn-intro',
    src: smallLearnIntro,
    texts: ['看一遍「小」怎么写。小，大小的小。先写中间竖钩，再写左边撇，最后写右边点。'],
  },
  {
    id: 'small-learn-char-mao',
    src: smallLearnCharMao,
    texts: ['猫', '猫。'],
  },
  {
    id: 'small-learn-char-miao',
    src: smallLearnCharMiao,
    texts: ['喵', '喵。'],
  },
  {
    id: 'small-learn-char-jiao',
    src: smallLearnCharJiao,
    texts: ['叫', '叫。'],
  },
  {
    id: 'small-learn-sentence',
    src: smallLearnSentence,
    texts: ['记住这句话：小猫喵喵叫。'],
  },
  {
    id: 'small-learn-final',
    src: smallLearnFinal,
    texts: ['叫。小猫喵喵叫！拼好啦！'],
  },
  {
    id: 'small-practice-listen',
    src: smallPracticeListen,
    texts: ['听，小猫咪喵喵叫。请找出「小」字。'],
  },
  {
    id: 'small-practice-picture',
    src: smallPracticePicture,
    texts: ['这是一只小猫咪。请找出「小」字。'],
  },
  {
    id: 'small-practice-shape',
    src: smallPracticeShape,
    texts: ['看字形：中间竖钩，左边一撇，右边一点。哪个是「小」字？'],
  },
  {
    id: 'small-write-speech',
    src: smallWriteSpeech,
    texts: ['记住大小的“小”：先写中间竖钩，再写左边一撇，最后写右边一点。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'small-write-done',
    src: smallWriteDone,
    texts: ['「小」写出来了'],
  },
  {
    id: 'small-speak-char',
    src: smallSpeakChar,
    texts: ['请说 小。', '请说 小'],
  },
  {
    id: 'small-speak-word',
    src: smallSpeakWord,
    texts: ['请说 小猫。', '请说 小猫'],
  },
  {
    id: 'small-speak-sentence',
    src: smallSpeakSentence,
    texts: ['请说 小猫喵喵叫。', '请说 小猫喵喵叫'],
  },
  {
    id: 'small-speak-target-sentence',
    src: smallSpeakTargetSentence,
    texts: ['小猫喵喵叫。', '小猫喵喵叫'],
  },
  {
    id: 'small-result',
    src: smallResult,
    texts: ['太棒了！你已经认识大小的“小”字，还会读小猫啦！'],
  },
]

export default voiceClips
