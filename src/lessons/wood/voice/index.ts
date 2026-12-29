import type { VoiceClip } from '@/audio/voice/types'

import woodChar from './wood-char.mp3'
import woodCorrect from './wood-correct.mp3'
import woodLearnCharChuan from './wood-learn-char-chuan.mp3'
import woodLearnCharTou from './wood-learn-char-tou.mp3'
import woodLearnCharXiao from './wood-learn-char-xiao.mp3'
import woodLearnCharZuo from './wood-learn-char-zuo.mp3'
import woodLearnFinal from './wood-learn-final.mp3'
import woodLearnIntro from './wood-learn-intro.mp3'
import woodLearnSentence from './wood-learn-sentence.mp3'
import woodPlayDone from './wood-play-done.mp3'
import woodPlaySpeech from './wood-play-speech.mp3'
import woodPracticeListen from './wood-practice-listen.mp3'
import woodPracticePicture from './wood-practice-picture.mp3'
import woodPracticeShape from './wood-practice-shape.mp3'
import woodResult from './wood-result.mp3'
import woodSpeakChar from './wood-speak-char.mp3'
import woodSpeakSentence from './wood-speak-sentence.mp3'
import woodSpeakTargetSentence from './wood-speak-target-sentence.mp3'
import woodSpeakWord from './wood-speak-word.mp3'
import woodWordMutou from './wood-word-mutou.mp3'
import woodWriteDone from './wood-write-done.mp3'
import woodWriteSpeech from './wood-write-speech.mp3'

/** 木字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'wood-char',
    src: woodChar,
    texts: ['木', '木。'],
  },
  {
    id: 'wood-correct',
    src: woodCorrect,
    texts: ['答对了，这是「木」字。'],
  },
  {
    id: 'wood-word-mutou',
    src: woodWordMutou,
    texts: ['木头'],
  },
  {
    id: 'wood-play-speech',
    src: woodPlaySpeech,
    texts: ['山坡上有一棵小树苗，等着长大。点一点周围的小芽，给它长出叶子吧！'],
  },
  {
    id: 'wood-play-done',
    src: woodPlayDone,
    texts: ['小树长成大树啦！这就是树木的木。'],
  },
  {
    id: 'wood-learn-intro',
    src: woodLearnIntro,
    texts: ['看一遍「木」怎么写。木，树木的木。先写一横，再写一竖，然后左边撇、右边捺。'],
  },
  {
    id: 'wood-learn-char-tou',
    src: woodLearnCharTou,
    texts: ['头', '头。'],
  },
  {
    id: 'wood-learn-char-zuo',
    src: woodLearnCharZuo,
    texts: ['做', '做。'],
  },
  {
    id: 'wood-learn-char-xiao',
    src: woodLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'wood-learn-char-chuan',
    src: woodLearnCharChuan,
    texts: ['船', '船。'],
  },
  {
    id: 'wood-learn-sentence',
    src: woodLearnSentence,
    texts: ['记住这句话：木头做小船。'],
  },
  {
    id: 'wood-learn-final',
    src: woodLearnFinal,
    texts: ['船。木头做小船！拼好啦！'],
  },
  {
    id: 'wood-practice-listen',
    src: woodPracticeListen,
    texts: ['听，风吹树叶的沙沙声。请找出「木」字。'],
  },
  {
    id: 'wood-practice-picture',
    src: woodPracticePicture,
    texts: ['大树是木头长出来的。请找出「木」字。'],
  },
  {
    id: 'wood-practice-shape',
    src: woodPracticeShape,
    texts: ['看字形：一横一竖，两边撇捺。哪个是「木」字？'],
  },
  {
    id: 'wood-write-speech',
    src: woodWriteSpeech,
    texts: ['记住树木的“木”：先写一横，再写一竖，左边撇、右边捺。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'wood-write-done',
    src: woodWriteDone,
    texts: ['「木」写出来了'],
  },
  {
    id: 'wood-speak-char',
    src: woodSpeakChar,
    texts: ['请说 木。', '请说 木'],
  },
  {
    id: 'wood-speak-word',
    src: woodSpeakWord,
    texts: ['请说 木头。', '请说 木头'],
  },
  {
    id: 'wood-speak-sentence',
    src: woodSpeakSentence,
    texts: ['请说 木头做小船。', '请说 木头做小船'],
  },
  {
    id: 'wood-speak-target-sentence',
    src: woodSpeakTargetSentence,
    texts: ['木头做小船。', '木头做小船'],
  },
  {
    id: 'wood-result',
    src: woodResult,
    texts: ['太棒了！你已经认识了木！'],
  },
]

export default voiceClips
