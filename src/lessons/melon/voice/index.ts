import type { VoiceClip } from '@/audio/voice/types'

import melonChar from './melon-char.mp3'
import melonCorrect from './melon-correct.mp3'
import melonLearnCharDa from './melon-learn-char-da.mp3'
import melonLearnCharTian from './melon-learn-char-tian.mp3'
import melonLearnCharXi from './melon-learn-char-xi.mp3'
import melonLearnCharYou from './melon-learn-char-you.mp3'
import melonLearnFinal from './melon-learn-final.mp3'
import melonLearnIntro from './melon-learn-intro.mp3'
import melonLearnSentence from './melon-learn-sentence.mp3'
import melonPlayDone from './melon-play-done.mp3'
import melonPlaySpeech from './melon-play-speech.mp3'
import melonPracticeListen from './melon-practice-listen.mp3'
import melonPracticePicture from './melon-practice-picture.mp3'
import melonPracticeShape from './melon-practice-shape.mp3'
import melonResult from './melon-result.mp3'
import melonSpeakChar from './melon-speak-char.mp3'
import melonSpeakSentence from './melon-speak-sentence.mp3'
import melonSpeakTargetSentence from './melon-speak-target-sentence.mp3'
import melonSpeakWord from './melon-speak-word.mp3'
import melonWordXigua from './melon-word-xigua.mp3'
import melonWriteDone from './melon-write-done.mp3'
import melonWriteSpeech from './melon-write-speech.mp3'

/** 瓜字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'melon-char',
    src: melonChar,
    texts: ['瓜', '瓜。'],
  },
  {
    id: 'melon-play-speech',
    src: melonPlaySpeech,
    texts: ['瓜藤上挂着三个小西瓜，点一点小瓜，让它们慢慢长大吧，跟着读一遍“瓜”。'],
  },
  {
    id: 'melon-play-done',
    src: melonPlayDone,
    texts: ['小西瓜长大啦！这就是西瓜的“瓜”。'],
  },
  {
    id: 'melon-learn-intro',
    src: melonLearnIntro,
    texts: ['看一遍「瓜」怎么写。瓜，西瓜的瓜。先写左边一撇，再写第二撇，接着写竖提，然后写一点，最后写一捺，一个圆圆的大西瓜。'],
  },
  {
    id: 'melon-learn-sentence',
    src: melonLearnSentence,
    texts: ['记住这句话：西瓜大又甜。'],
  },
  {
    id: 'melon-learn-char-xi',
    src: melonLearnCharXi,
    texts: ['西', '西。'],
  },
  {
    id: 'melon-learn-char-da',
    src: melonLearnCharDa,
    texts: ['大', '大。'],
  },
  {
    id: 'melon-learn-char-you',
    src: melonLearnCharYou,
    texts: ['又', '又。'],
  },
  {
    id: 'melon-learn-char-tian',
    src: melonLearnCharTian,
    texts: ['甜', '甜。'],
  },
  {
    id: 'melon-learn-final',
    src: melonLearnFinal,
    texts: ['甜。西瓜大又甜！拼好啦！'],
  },
  {
    id: 'melon-practice-listen',
    src: melonPracticeListen,
    texts: ['听一听：西瓜的“瓜”字。请把它找出来。'],
  },
  {
    id: 'melon-practice-picture',
    src: melonPracticePicture,
    texts: ['这是一个圆滚滚的大西瓜。请找出“瓜”字。'],
  },
  {
    id: 'melon-practice-shape',
    src: melonPracticeShape,
    texts: ['看字形：外面两片瓜叶，里面圆圆的瓜身。哪个是“瓜”字？'],
  },
  {
    id: 'melon-correct',
    src: melonCorrect,
    texts: ['答对了，这是「瓜」字。'],
  },
  {
    id: 'melon-write-speech',
    src: melonWriteSpeech,
    texts: ['记住西瓜的“瓜”：先写左边一撇，再写第二撇，接着写竖提，然后写一点，最后写一捺。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'melon-write-done',
    src: melonWriteDone,
    texts: ['「瓜」写出来了'],
  },
  {
    id: 'melon-speak-char',
    src: melonSpeakChar,
    texts: ['请说 瓜。', '请说 瓜'],
  },
  {
    id: 'melon-speak-word',
    src: melonSpeakWord,
    texts: ['请说 西瓜。', '请说 西瓜'],
  },
  {
    id: 'melon-word-xigua',
    src: melonWordXigua,
    texts: ['西瓜', '西瓜。'],
  },
  {
    id: 'melon-speak-sentence',
    src: melonSpeakSentence,
    texts: ['请说 西瓜大又甜。', '请说 西瓜大又甜'],
  },
  {
    id: 'melon-speak-target-sentence',
    src: melonSpeakTargetSentence,
    texts: ['西瓜大又甜', '西瓜大又甜。'],
  },
  {
    id: 'melon-result',
    src: melonResult,
    texts: ['太棒了！你已经认识西瓜的“瓜”字，还会读西瓜啦！'],
  },
]

export default voiceClips
