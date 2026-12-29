import type { VoiceClip } from '@/audio/voice/types'

import fishChar from './fish-char.mp3'
import fishCorrect from './fish-correct.mp3'
import fishLearnCharLi from './fish-learn-char-li.mp3'
import fishLearnCharShui from './fish-learn-char-shui.mp3'
import fishLearnCharXiao from './fish-learn-char-xiao.mp3'
import fishLearnCharYou from './fish-learn-char-you.mp3'
import fishLearnFinal from './fish-learn-final.mp3'
import fishLearnIntro from './fish-learn-intro.mp3'
import fishLearnSentence from './fish-learn-sentence.mp3'
import fishPlayDone from './fish-play-done.mp3'
import fishPlaySpeech from './fish-play-speech.mp3'
import fishPracticeListen from './fish-practice-listen.mp3'
import fishPracticePicture from './fish-practice-picture.mp3'
import fishPracticeShape from './fish-practice-shape.mp3'
import fishResult from './fish-result.mp3'
import fishSpeakChar from './fish-speak-char.mp3'
import fishSpeakSentence from './fish-speak-sentence.mp3'
import fishSpeakTargetSentence from './fish-speak-target-sentence.mp3'
import fishSpeakWord from './fish-speak-word.mp3'
import fishWordXiaoyu from './fish-word-xiaoyu.mp3'
import fishWriteDone from './fish-write-done.mp3'
import fishWriteSpeech from './fish-write-speech.mp3'

/** 池塘喂小鱼字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'fish-char',
    src: fishChar,
    texts: ['鱼', '鱼。'],
  },
  {
    id: 'fish-correct',
    src: fishCorrect,
    texts: ['答对了，这是「鱼」字。'],
  },
  {
    id: 'fish-word-xiaoyu',
    src: fishWordXiaoyu,
    texts: ['小鱼'],
  },
  {
    id: 'fish-play-speech',
    src: fishPlaySpeech,
    texts: ['池塘里的小鱼游来游去，肚子饿啦！点一点水面上的鱼食，喂给小鱼吃吧。'],
  },
  {
    id: 'fish-play-done',
    src: fishPlayDone,
    texts: ['三条小鱼都吃饱啦！它们都是小鱼的鱼。'],
  },
  {
    id: 'fish-learn-intro',
    src: fishLearnIntro,
    texts: ['看一遍「鱼」怎么写。鱼，小鱼的鱼。上面是刀字头，中间是田，下面还有一横。'],
  },
  {
    id: 'fish-learn-char-xiao',
    src: fishLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'fish-learn-char-shui',
    src: fishLearnCharShui,
    texts: ['水', '水。'],
  },
  {
    id: 'fish-learn-char-li',
    src: fishLearnCharLi,
    texts: ['里', '里。'],
  },
  {
    id: 'fish-learn-char-you',
    src: fishLearnCharYou,
    texts: ['游', '游。'],
  },
  {
    id: 'fish-learn-sentence',
    src: fishLearnSentence,
    texts: ['记住这句话：小鱼水里游。'],
  },
  {
    id: 'fish-learn-final',
    src: fishLearnFinal,
    texts: ['游。小鱼水里游！拼好啦！'],
  },
  {
    id: 'fish-practice-listen',
    src: fishPracticeListen,
    texts: ['听，小鱼吐泡泡的声音。请找出「鱼」字。'],
  },
  {
    id: 'fish-practice-picture',
    src: fishPracticePicture,
    texts: ['池塘里游着一条小鱼。请找出「鱼」字。'],
  },
  {
    id: 'fish-practice-shape',
    src: fishPracticeShape,
    texts: ['看字形：上面刀字头，中间一个田，下面一横。哪个是「鱼」字？'],
  },
  {
    id: 'fish-write-speech',
    src: fishWriteSpeech,
    texts: ['记住小鱼的“鱼”：先写刀字头，再写中间的田，最后下面一横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'fish-write-done',
    src: fishWriteDone,
    texts: ['「鱼」写出来了'],
  },
  {
    id: 'fish-speak-char',
    src: fishSpeakChar,
    texts: ['请说 鱼。', '请说 鱼'],
  },
  {
    id: 'fish-speak-word',
    src: fishSpeakWord,
    texts: ['请说 小鱼。', '请说 小鱼'],
  },
  {
    id: 'fish-speak-sentence',
    src: fishSpeakSentence,
    texts: ['请说 小鱼水里游。', '请说 小鱼水里游'],
  },
  {
    id: 'fish-speak-target-sentence',
    src: fishSpeakTargetSentence,
    texts: ['小鱼水里游。', '小鱼水里游'],
  },
  {
    id: 'fish-result',
    src: fishResult,
    texts: ['太棒了！你已经认识了小鱼的鱼！'],
  },
]

export default voiceClips
