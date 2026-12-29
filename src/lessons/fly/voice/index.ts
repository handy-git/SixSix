import type { VoiceClip } from '@/audio/voice/types'

import flyChar from './fly-char.mp3'
import flyCorrect from './fly-correct.mp3'
import flyLearnCharNiao from './fly-learn-char-niao.mp3'
import flyLearnCharShang from './fly-learn-char-shang.mp3'
import flyLearnCharTian from './fly-learn-char-tian.mp3'
import flyLearnCharXiao from './fly-learn-char-xiao.mp3'
import flyLearnFinal from './fly-learn-final.mp3'
import flyLearnIntro from './fly-learn-intro.mp3'
import flyLearnSentence from './fly-learn-sentence.mp3'
import flyPlayDone from './fly-play-done.mp3'
import flyPlaySpeech from './fly-play-speech.mp3'
import flyPracticeListen from './fly-practice-listen.mp3'
import flyPracticePicture from './fly-practice-picture.mp3'
import flyPracticeShape from './fly-practice-shape.mp3'
import flyResult from './fly-result.mp3'
import flySpeakChar from './fly-speak-char.mp3'
import flySpeakSentence from './fly-speak-sentence.mp3'
import flySpeakTargetSentence from './fly-speak-target-sentence.mp3'
import flySpeakWord from './fly-speak-word.mp3'
import flyWordFeiniao from './fly-word-feiniao.mp3'
import flyWriteDone from './fly-write-done.mp3'
import flyWriteSpeech from './fly-write-speech.mp3'

/** 飞字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'fly-char',
    src: flyChar,
    texts: ['飞', '飞。'],
  },
  {
    id: 'fly-play-speech',
    src: flyPlaySpeech,
    texts: ['树林里停着几只小鸟呢！点一点小鸟，让它扇扇翅膀飞向远方，跟着读一遍“飞”。'],
  },
  {
    id: 'fly-play-done',
    src: flyPlayDone,
    texts: ['小鸟都飞起来啦！这就是飞翔的“飞”。'],
  },
  {
    id: 'fly-learn-intro',
    src: flyLearnIntro,
    texts: ['看一遍「飞」怎么写。飞，飞翔的飞。先写横斜钩，再写一撇，最后写一点，就像一只展翅的小鸟。'],
  },
  {
    id: 'fly-learn-char-xiao',
    src: flyLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'fly-learn-char-niao',
    src: flyLearnCharNiao,
    texts: ['鸟', '鸟。'],
  },
  {
    id: 'fly-learn-char-shang',
    src: flyLearnCharShang,
    texts: ['上', '上。'],
  },
  {
    id: 'fly-learn-char-tian',
    src: flyLearnCharTian,
    texts: ['天', '天。'],
  },
  {
    id: 'fly-learn-sentence',
    src: flyLearnSentence,
    texts: ['记住这句话：小鸟飞上天。'],
  },
  {
    id: 'fly-learn-final',
    src: flyLearnFinal,
    texts: ['天。小鸟飞上天！拼好啦！'],
  },
  {
    id: 'fly-practice-listen',
    src: flyPracticeListen,
    texts: ['听一听：飞翔的“飞”字。请把它找出来。'],
  },
  {
    id: 'fly-practice-picture',
    src: flyPracticePicture,
    texts: ['这是一只展翅飞翔的小鸟。请找出“飞”字。'],
  },
  {
    id: 'fly-practice-shape',
    src: flyPracticeShape,
    texts: ['看字形：横斜钩带着一撇一点，像一只展翅的小鸟。哪个是“飞”字？'],
  },
  {
    id: 'fly-correct',
    src: flyCorrect,
    texts: ['答对了，这是「飞」字。'],
  },
  {
    id: 'fly-write-speech',
    src: flyWriteSpeech,
    texts: ['记住飞翔的“飞”：先写横斜钩，再写一撇，最后写一点。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'fly-write-done',
    src: flyWriteDone,
    texts: ['「飞」写出来了'],
  },
  {
    id: 'fly-speak-char',
    src: flySpeakChar,
    texts: ['请说 飞。', '请说 飞'],
  },
  {
    id: 'fly-speak-word',
    src: flySpeakWord,
    texts: ['请说 飞鸟。', '请说 飞鸟'],
  },
  {
    id: 'fly-word-feiniao',
    src: flyWordFeiniao,
    texts: ['飞鸟'],
  },
  {
    id: 'fly-speak-sentence',
    src: flySpeakSentence,
    texts: ['请说 小鸟飞上天。', '请说 小鸟飞上天'],
  },
  {
    id: 'fly-speak-target-sentence',
    src: flySpeakTargetSentence,
    texts: ['小鸟飞上天。', '小鸟飞上天'],
  },
  {
    id: 'fly-result',
    src: flyResult,
    texts: ['太棒了！你已经认识飞翔的“飞”字，还会读飞鸟啦！'],
  },
]

export default voiceClips
