import type { VoiceClip } from '@/audio/voice/types'

import birdChar from './bird-char.mp3'
import birdCorrect from './bird-correct.mp3'
import birdLearnCharTou from './bird-learn-char-tou.mp3'
import birdLearnCharZhan from './bird-learn-char-zhan.mp3'
import birdLearnCharZhi from './bird-learn-char-zhi.mp3'
import birdLearnCharXiao from './bird-learn-char-xiao.mp3'
import birdLearnFinal from './bird-learn-final.mp3'
import birdLearnIntro from './bird-learn-intro.mp3'
import birdLearnSentence from './bird-learn-sentence.mp3'
import birdPlayDone from './bird-play-done.mp3'
import birdPlaySpeech from './bird-play-speech.mp3'
import birdPracticeListen from './bird-practice-listen.mp3'
import birdPracticePicture from './bird-practice-picture.mp3'
import birdPracticeShape from './bird-practice-shape.mp3'
import birdResult from './bird-result.mp3'
import birdSpeakChar from './bird-speak-char.mp3'
import birdSpeakSentence from './bird-speak-sentence.mp3'
import birdSpeakTargetSentence from './bird-speak-target-sentence.mp3'
import birdSpeakWord from './bird-speak-word.mp3'
import birdWordXiaoniao from './bird-word-xiaoniao.mp3'
import birdWriteDone from './bird-write-done.mp3'
import birdWriteSpeech from './bird-write-speech.mp3'

/** 鸟字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'bird-char',
    src: birdChar,
    texts: ['鸟', '鸟。'],
  },
  {
    id: 'bird-play-speech',
    src: birdPlaySpeech,
    texts: ['小鸟肚子饿啦！点一点树叶上的小虫子，喂给枝头的小鸟，跟着读一遍“鸟”。'],
  },
  {
    id: 'bird-play-done',
    src: birdPlayDone,
    texts: ['小鸟吃饱啦！这就是小鸟的“鸟”。'],
  },
  {
    id: 'bird-learn-intro',
    src: birdLearnIntro,
    texts: ['看一遍「鸟」怎么写。鸟，小鸟的鸟。先写一撇，再写横折钩，然后写一点，接着写竖折折钩，最后写一横，就像一只圆滚滚的小鸟。'],
  },
  {
    id: 'bird-learn-char-xiao',
    src: birdLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'bird-learn-char-zhan',
    src: birdLearnCharZhan,
    texts: ['站', '站。'],
  },
  {
    id: 'bird-learn-char-zhi',
    src: birdLearnCharZhi,
    texts: ['枝', '枝。'],
  },
  {
    id: 'bird-learn-char-tou',
    src: birdLearnCharTou,
    texts: ['头', '头。'],
  },
  {
    id: 'bird-learn-sentence',
    src: birdLearnSentence,
    texts: ['记住这句话：小鸟站枝头。'],
  },
  {
    id: 'bird-learn-final',
    src: birdLearnFinal,
    texts: ['头。小鸟站枝头！拼好啦！'],
  },
  {
    id: 'bird-practice-listen',
    src: birdPracticeListen,
    texts: ['听一听：小鸟的“鸟”字。请把它找出来。'],
  },
  {
    id: 'bird-practice-picture',
    src: birdPracticePicture,
    texts: ['这是枝头蹦蹦跳跳的小鸟。请找出“鸟”字。'],
  },
  {
    id: 'bird-practice-shape',
    src: birdPracticeShape,
    texts: ['看字形：一只圆滚滚、长着小嘴的小鸟。哪个是“鸟”字？'],
  },
  {
    id: 'bird-correct',
    src: birdCorrect,
    texts: ['答对了，这是「鸟」字。'],
  },
  {
    id: 'bird-write-speech',
    src: birdWriteSpeech,
    texts: ['记住小鸟的“鸟”：先写一撇，再写横折钩，然后写一点，接着写竖折折钩，最后写一横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'bird-write-done',
    src: birdWriteDone,
    texts: ['「鸟」写出来了'],
  },
  {
    id: 'bird-speak-char',
    src: birdSpeakChar,
    texts: ['请说 鸟。', '请说 鸟'],
  },
  {
    id: 'bird-speak-word',
    src: birdSpeakWord,
    texts: ['请说 小鸟。', '请说 小鸟'],
  },
  {
    id: 'bird-speak-sentence',
    src: birdSpeakSentence,
    texts: ['请说 小鸟站枝头。', '请说 小鸟站枝头'],
  },
  {
    id: 'bird-word-xiaoniao',
    src: birdWordXiaoniao,
    texts: ['小鸟'],
  },
  {
    id: 'bird-speak-target-sentence',
    src: birdSpeakTargetSentence,
    texts: ['小鸟站枝头。', '小鸟站枝头'],
  },
  {
    id: 'bird-result',
    src: birdResult,
    texts: ['太棒了！你已经认识小鸟的“鸟”字，还会读小鸟啦！'],
  },
]

export default voiceClips
