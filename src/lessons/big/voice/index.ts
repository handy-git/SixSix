import type { VoiceClip } from '@/audio/voice/types'

import bigChar from './big-char.mp3'
import bigCorrect from './big-correct.mp3'
import bigLearnCharBi from './big-learn-char-bi.mp3'
import bigLearnCharChang from './big-learn-char-chang.mp3'
import bigLearnCharXiang from './big-learn-char-xiang.mp3'
import bigLearnCharZi from './big-learn-char-zi.mp3'
import bigLearnFinal from './big-learn-final.mp3'
import bigLearnIntro from './big-learn-intro.mp3'
import bigLearnSentence from './big-learn-sentence.mp3'
import bigPlayDone from './big-play-done.mp3'
import bigPlaySpeech from './big-play-speech.mp3'
import bigPracticeListen from './big-practice-listen.mp3'
import bigPracticePicture from './big-practice-picture.mp3'
import bigPracticeShape from './big-practice-shape.mp3'
import bigResult from './big-result.mp3'
import bigSpeakChar from './big-speak-char.mp3'
import bigSpeakSentence from './big-speak-sentence.mp3'
import bigSpeakTargetSentence from './big-speak-target-sentence.mp3'
import bigSpeakWord from './big-speak-word.mp3'
import bigWordXiang from './big-word-xiang.mp3'
import bigWriteDone from './big-write-done.mp3'
import bigWriteSpeech from './big-write-speech.mp3'

/** 大象吹气球字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'big-char',
    src: bigChar,
    texts: ['大', '大。'],
  },
  {
    id: 'big-correct',
    src: bigCorrect,
    texts: ['答对了，这是「大」字。'],
  },
  {
    id: 'big-word-xiang',
    src: bigWordXiang,
    texts: ['大象'],
  },
  {
    id: 'big-play-speech',
    src: bigPlaySpeech,
    texts: ['大象有一只小气球。点一点气球，帮它吹得越来越大吧！'],
  },
  {
    id: 'big-play-done',
    src: bigPlayDone,
    texts: ['气球吹得大大的！这就是大小的“大”。'],
  },
  {
    id: 'big-learn-intro',
    src: bigLearnIntro,
    texts: ['看一遍「大」怎么写。大，大象的大。先写中间一横，再写左边撇，最后右边捺。'],
  },
  {
    id: 'big-learn-char-xiang',
    src: bigLearnCharXiang,
    texts: ['象', '象。'],
  },
  {
    id: 'big-learn-char-bi',
    src: bigLearnCharBi,
    texts: ['鼻', '鼻。'],
  },
  {
    id: 'big-learn-char-zi',
    src: bigLearnCharZi,
    texts: ['子', '子。'],
  },
  {
    id: 'big-learn-char-chang',
    src: bigLearnCharChang,
    texts: ['长', '长。'],
  },
  {
    id: 'big-learn-sentence',
    src: bigLearnSentence,
    texts: ['记住这句话：大象鼻子长。'],
  },
  {
    id: 'big-learn-final',
    src: bigLearnFinal,
    texts: ['长。大象鼻子长！拼好啦！'],
  },
  {
    id: 'big-practice-listen',
    src: bigPracticeListen,
    texts: ['听一听：大象的“大”字。请把它找出来。'],
  },
  {
    id: 'big-practice-picture',
    src: bigPracticePicture,
    texts: ['这是一只大大的大象。请找出“大”字。'],
  },
  {
    id: 'big-practice-shape',
    src: bigPracticeShape,
    texts: ['看字形：中间一横，撇和捺向两边张开。哪个是“大”字？'],
  },
  {
    id: 'big-write-speech',
    src: bigWriteSpeech,
    texts: ['记住大象的“大”：先写中间一横，再写左边撇，最后写右边捺。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'big-write-done',
    src: bigWriteDone,
    texts: ['「大」写出来了'],
  },
  {
    id: 'big-speak-char',
    src: bigSpeakChar,
    texts: ['请说 大。', '请说 大'],
  },
  {
    id: 'big-speak-word',
    src: bigSpeakWord,
    texts: ['请说 大象。', '请说 大象'],
  },
  {
    id: 'big-speak-sentence',
    src: bigSpeakSentence,
    texts: ['请说 大家一起玩。', '请说 大家一起玩'],
  },
  {
    id: 'big-speak-target-sentence',
    src: bigSpeakTargetSentence,
    texts: ['大家一起玩。', '大家一起玩'],
  },
  {
    id: 'big-result',
    src: bigResult,
    texts: ['太棒了！你已经认识大象的“大”字，还会读大象啦！'],
  },
]

export default voiceClips
