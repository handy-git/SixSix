import type { VoiceClip } from '@/audio/voice/types'

import goChar from './go-char.mp3'
import goCorrect from './go-correct.mp3'
import goLearnCharGong from './go-learn-char-gong.mp3'
import goLearnCharWan from './go-learn-char-wan.mp3'
import goLearnCharWo from './go-learn-char-wo.mp3'
import goLearnCharYuan from './go-learn-char-yuan.mp3'
import goLearnFinal from './go-learn-final.mp3'
import goLearnIntro from './go-learn-intro.mp3'
import goLearnSentence from './go-learn-sentence.mp3'
import goPlayDone from './go-play-done.mp3'
import goPlaySpeech from './go-play-speech.mp3'
import goPracticeListen from './go-practice-listen.mp3'
import goPracticePicture from './go-practice-picture.mp3'
import goPracticeShape from './go-practice-shape.mp3'
import goResult from './go-result.mp3'
import goSpeakChar from './go-speak-char.mp3'
import goSpeakSentence from './go-speak-sentence.mp3'
import goSpeakTargetSentence from './go-speak-target-sentence.mp3'
import goSpeakWord from './go-speak-word.mp3'
import goWord from './go-word.mp3'
import goWriteDone from './go-write-done.mp3'
import goWriteSpeech from './go-write-speech.mp3'

/** 「去」字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'go-char',
    src: goChar,
    texts: ['去', '去。'],
  },
  {
    id: 'go-correct',
    src: goCorrect,
    texts: ['答对了，这是「去」字。'],
  },
  {
    id: 'go-word',
    src: goWord,
    texts: ['出去'],
  },
  {
    id: 'go-play-speech',
    src: goPlaySpeech,
    texts: ['小狐狸要去公园玩啦！点一点地上的小物件，把它收进小背包，跟着读一遍“去”。'],
  },
  {
    id: 'go-play-done',
    src: goPlayDone,
    texts: ['三样东西都收好啦，咱们一起去公园！这就是出去的“去”。'],
  },
  {
    id: 'go-learn-intro',
    src: goLearnIntro,
    texts: ['看一遍「去」怎么写。去，出去的去。上面是土，下面是厶。'],
  },
  {
    id: 'go-learn-char-wo',
    src: goLearnCharWo,
    texts: ['我', '我。'],
  },
  {
    id: 'go-learn-char-gong',
    src: goLearnCharGong,
    texts: ['公', '公。'],
  },
  {
    id: 'go-learn-char-yuan',
    src: goLearnCharYuan,
    texts: ['园', '园。'],
  },
  {
    id: 'go-learn-char-wan',
    src: goLearnCharWan,
    texts: ['玩', '玩。'],
  },
  {
    id: 'go-learn-sentence',
    src: goLearnSentence,
    texts: ['记住这句话：我去公园玩。'],
  },
  {
    id: 'go-learn-final',
    src: goLearnFinal,
    texts: ['玩。我去公园玩！拼好啦！'],
  },
  {
    id: 'go-practice-listen',
    src: goPracticeListen,
    texts: ['听一听：出去的“去”字。请把它找出来。'],
  },
  {
    id: 'go-practice-picture',
    src: goPracticePicture,
    texts: ['小狐狸背着小背包，出门去公园玩。请找出出去的“去”字。'],
  },
  {
    id: 'go-practice-shape',
    src: goPracticeShape,
    texts: ['看字形：上面是“土”，下面是“厶”。哪个是出去的“去”字？'],
  },
  {
    id: 'go-write-speech',
    src: goWriteSpeech,
    texts: ['记住出去的“去”：先写一横，再写一竖，然后一横，接着撇折，最后写一点。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'go-write-done',
    src: goWriteDone,
    texts: ['「去」写出来了'],
  },
  {
    id: 'go-speak-char',
    src: goSpeakChar,
    texts: ['请说 去。', '请说 去'],
  },
  {
    id: 'go-speak-word',
    src: goSpeakWord,
    texts: ['请说 出去。', '请说 出去'],
  },
  {
    id: 'go-speak-sentence',
    src: goSpeakSentence,
    texts: ['请说 我去公园玩。', '请说 我去公园玩'],
  },
  {
    id: 'go-speak-target-sentence',
    src: goSpeakTargetSentence,
    texts: ['我去公园玩。', '我去公园玩'],
  },
  {
    id: 'go-result',
    src: goResult,
    texts: ['太棒了！你已经认识了出去的“去”字，还会读出去啦！'],
  },
]

export default voiceClips
