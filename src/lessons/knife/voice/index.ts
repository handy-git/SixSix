import type { VoiceClip } from '@/audio/voice/types'

import knifeChar from './knife-char.mp3'
import knifeCorrect from './knife-correct.mp3'
import knifeLearnCharGua from './knife-learn-char-gua.mp3'
import knifeLearnCharQie from './knife-learn-char-qie.mp3'
import knifeLearnCharXi from './knife-learn-char-xi.mp3'
import knifeLearnCharXiao from './knife-learn-char-xiao.mp3'
import knifeLearnFinal from './knife-learn-final.mp3'
import knifeLearnIntro from './knife-learn-intro.mp3'
import knifeLearnSentence from './knife-learn-sentence.mp3'
import knifePlayDone from './knife-play-done.mp3'
import knifePlaySpeech from './knife-play-speech.mp3'
import knifePracticeListen from './knife-practice-listen.mp3'
import knifePracticePicture from './knife-practice-picture.mp3'
import knifePracticeShape from './knife-practice-shape.mp3'
import knifeResult from './knife-result.mp3'
import knifeSpeakChar from './knife-speak-char.mp3'
import knifeSpeakSentence from './knife-speak-sentence.mp3'
import knifeSpeakTargetSentence from './knife-speak-target-sentence.mp3'
import knifeSpeakWord from './knife-speak-word.mp3'
import knifeWordXiaodao from './knife-word-xiaodao.mp3'
import knifeWriteDone from './knife-write-done.mp3'
import knifeWriteSpeech from './knife-write-speech.mp3'

/** 刀字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'knife-char',
    src: knifeChar,
    texts: ['刀', '刀。'],
  },
  {
    id: 'knife-correct',
    src: knifeCorrect,
    texts: ['答对了，这是「刀」字。'],
  },
  {
    id: 'knife-word-xiaodao',
    src: knifeWordXiaodao,
    texts: ['小刀'],
  },
  {
    id: 'knife-play-speech',
    src: knifePlaySpeech,
    texts: ['小厨师来分水果啦！点一点水果，安全的小小刀就把它切成两半，跟着读一遍小刀的“刀”。'],
  },
  {
    id: 'knife-play-done',
    src: knifePlayDone,
    texts: ['三块水果都切好啦！这就是小刀的“刀”。'],
  },
  {
    id: 'knife-learn-intro',
    src: knifeLearnIntro,
    texts: ['看一遍「刀」怎么写。刀，小刀的刀。先写横折钩，再写一撇，像一把小弯刀的样子。'],
  },
  {
    id: 'knife-learn-char-xiao',
    src: knifeLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'knife-learn-char-qie',
    src: knifeLearnCharQie,
    texts: ['切', '切。'],
  },
  {
    id: 'knife-learn-char-xi',
    src: knifeLearnCharXi,
    texts: ['西', '西。'],
  },
  {
    id: 'knife-learn-char-gua',
    src: knifeLearnCharGua,
    texts: ['瓜', '瓜。'],
  },
  {
    id: 'knife-learn-sentence',
    src: knifeLearnSentence,
    texts: ['记住这句话：小刀切西瓜。'],
  },
  {
    id: 'knife-learn-final',
    src: knifeLearnFinal,
    texts: ['瓜。小刀切西瓜！拼好啦！'],
  },
  {
    id: 'knife-practice-listen',
    src: knifePracticeListen,
    texts: ['听一听：小刀的“刀”字。请把它找出来。'],
  },
  {
    id: 'knife-practice-picture',
    src: knifePracticePicture,
    texts: ['这是小水果刀。请找出小刀的“刀”字。'],
  },
  {
    id: 'knife-practice-shape',
    src: knifePracticeShape,
    texts: ['看字形：横折钩加一撇，像一把小弯刀。哪个是小刀的“刀”字？'],
  },
  {
    id: 'knife-write-speech',
    src: knifeWriteSpeech,
    texts: ['记住小刀的“刀”：先写横折钩，再写一撇。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'knife-write-done',
    src: knifeWriteDone,
    texts: ['「刀」写出来了'],
  },
  {
    id: 'knife-speak-char',
    src: knifeSpeakChar,
    texts: ['请说 刀。', '请说 刀'],
  },
  {
    id: 'knife-speak-word',
    src: knifeSpeakWord,
    texts: ['请说 小刀。', '请说 小刀'],
  },
  {
    id: 'knife-speak-sentence',
    src: knifeSpeakSentence,
    texts: ['请说 小刀切西瓜。', '请说 小刀切西瓜'],
  },
  {
    id: 'knife-speak-target-sentence',
    src: knifeSpeakTargetSentence,
    texts: ['小刀切西瓜。', '小刀切西瓜'],
  },
  {
    id: 'knife-result',
    src: knifeResult,
    texts: ['太棒了！你已经认识了小刀的“刀”字，还会读小刀啦！'],
  },
]

export default voiceClips
