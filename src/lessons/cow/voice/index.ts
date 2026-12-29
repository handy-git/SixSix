import type { VoiceClip } from '@/audio/voice/types'

import cowChar from './cow-char.mp3'
import cowCorrect from './cow-correct.mp3'
import cowLearnCharAi from './cow-learn-char-ai.mp3'
import cowLearnCharCao from './cow-learn-char-cao.mp3'
import cowLearnCharChi from './cow-learn-char-chi.mp3'
import cowLearnCharQing from './cow-learn-char-qing.mp3'
import cowLearnCharXiao from './cow-learn-char-xiao.mp3'
import cowLearnFinal from './cow-learn-final.mp3'
import cowLearnIntro from './cow-learn-intro.mp3'
import cowLearnSentence from './cow-learn-sentence.mp3'
import cowPlayDone from './cow-play-done.mp3'
import cowPlaySpeech from './cow-play-speech.mp3'
import cowPracticeListen from './cow-practice-listen.mp3'
import cowPracticePicture from './cow-practice-picture.mp3'
import cowPracticeShape from './cow-practice-shape.mp3'
import cowResult from './cow-result.mp3'
import cowSpeakChar from './cow-speak-char.mp3'
import cowSpeakSentence from './cow-speak-sentence.mp3'
import cowSpeakTargetSentence from './cow-speak-target-sentence.mp3'
import cowSpeakWord from './cow-speak-word.mp3'
import cowWord from './cow-word.mp3'
import cowWriteDone from './cow-write-done.mp3'
import cowWriteSpeech from './cow-write-speech.mp3'

/** 牛字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'cow-char',
    src: cowChar,
    texts: ['牛', '牛。'],
  },
  {
    id: 'cow-correct',
    src: cowCorrect,
    texts: ['答对了，这是「牛」字。'],
  },
  {
    id: 'cow-word',
    src: cowWord,
    texts: ['小牛'],
  },
  {
    id: 'cow-play-speech',
    src: cowPlaySpeech,
    texts: ['小牛饿啦，想吃青草。把青草拖到小牛嘴边，喂它吃吧，跟着读一遍“牛”。'],
  },
  {
    id: 'cow-play-done',
    src: cowPlayDone,
    texts: ['三丛青草都吃完啦！这就是小牛的“牛”。'],
  },
  {
    id: 'cow-learn-intro',
    src: cowLearnIntro,
    texts: ['看一遍「牛」怎么写。牛，小牛的牛。先写一撇，再写两横，最后一竖穿下来，像小牛的角和身子。'],
  },
  {
    id: 'cow-learn-char-xiao',
    src: cowLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'cow-learn-char-ai',
    src: cowLearnCharAi,
    texts: ['爱', '爱。'],
  },
  {
    id: 'cow-learn-char-chi',
    src: cowLearnCharChi,
    texts: ['吃', '吃。'],
  },
  {
    id: 'cow-learn-char-qing',
    src: cowLearnCharQing,
    texts: ['青', '青。'],
  },
  {
    id: 'cow-learn-char-cao',
    src: cowLearnCharCao,
    texts: ['草', '草。'],
  },
  {
    id: 'cow-learn-sentence',
    src: cowLearnSentence,
    texts: ['记住这句话：小牛爱吃青草。'],
  },
  {
    id: 'cow-learn-final',
    src: cowLearnFinal,
    texts: ['草。小牛爱吃青草！拼好啦！'],
  },
  {
    id: 'cow-practice-listen',
    src: cowPracticeListen,
    texts: ['听，小牛哞哞叫。请找出「牛」字。'],
  },
  {
    id: 'cow-practice-picture',
    src: cowPracticePicture,
    texts: ['这是草地上的小牛。请找出「牛」字。'],
  },
  {
    id: 'cow-practice-shape',
    src: cowPracticeShape,
    texts: ['看字形：一撇在上，两横中间，一竖穿下来。哪个是「牛」字？'],
  },
  {
    id: 'cow-write-speech',
    src: cowWriteSpeech,
    texts: ['记住小牛的“牛”：先写一撇，再写两横，最后一竖。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'cow-write-done',
    src: cowWriteDone,
    texts: ['「牛」写出来了'],
  },
  {
    id: 'cow-speak-char',
    src: cowSpeakChar,
    texts: ['请说 牛。', '请说 牛'],
  },
  {
    id: 'cow-speak-word',
    src: cowSpeakWord,
    texts: ['请说 小牛。', '请说 小牛'],
  },
  {
    id: 'cow-speak-sentence',
    src: cowSpeakSentence,
    texts: ['请说 小牛爱吃青草。', '请说 小牛爱吃青草'],
  },
  {
    id: 'cow-speak-target-sentence',
    src: cowSpeakTargetSentence,
    texts: ['小牛爱吃青草。', '小牛爱吃青草'],
  },
  {
    id: 'cow-result',
    src: cowResult,
    texts: ['太棒了！你已经认识了小牛的“牛”字，还会读小牛啦！'],
  },
]

export default voiceClips
