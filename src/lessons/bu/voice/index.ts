import type { VoiceClip } from '@/audio/voice/types'

import buChar from './bu-char.mp3'
import buCorrect from './bu-correct.mp3'
import buLearnCharBi from './bu-learn-char-bi.mp3'
import buLearnCharKu from './bu-learn-char-ku.mp3'
import buLearnCharYao from './bu-learn-char-yao.mp3'
import buLearnCharZi from './bu-learn-char-zi.mp3'
import buLearnFinal from './bu-learn-final.mp3'
import buLearnIntro from './bu-learn-intro.mp3'
import buLearnSentence from './bu-learn-sentence.mp3'
import buPlayDone from './bu-play-done.mp3'
import buPlaySpeech from './bu-play-speech.mp3'
import buPracticeListen from './bu-practice-listen.mp3'
import buPracticePicture from './bu-practice-picture.mp3'
import buPracticeShape from './bu-practice-shape.mp3'
import buResult from './bu-result.mp3'
import buSpeakChar from './bu-speak-char.mp3'
import buSpeakSentence from './bu-speak-sentence.mp3'
import buSpeakTargetSentence from './bu-speak-target-sentence.mp3'
import buSpeakWord from './bu-speak-word.mp3'
import buWordBuyao from './bu-word-buyao.mp3'
import buWriteDone from './bu-write-done.mp3'
import buWriteSpeech from './bu-write-speech.mp3'

/** 不字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'bu-char',
    src: buChar,
    texts: ['不', '不。'],
  },
  {
    id: 'bu-play-speech',
    src: buPlaySpeech,
    texts: ['小糖果、小饼干都摆在桌上啦！点一点要摆手拒绝的小点心，跟着老师一起摇头说“不”。'],
  },
  {
    id: 'bu-play-done',
    src: buPlayDone,
    texts: ['对啦！摆手说“不”，这就是不要的“不”。'],
  },
  {
    id: 'bu-learn-intro',
    src: buLearnIntro,
    texts: ['看一遍「不」怎么写。不，不要的不。先写上面一横，再往左撇下来，然后写中间一竖，最后右边点上一点。'],
  },
  {
    id: 'bu-learn-char-yao',
    src: buLearnCharYao,
    texts: ['要', '要。'],
  },
  {
    id: 'bu-learn-char-ku',
    src: buLearnCharKu,
    texts: ['哭', '哭。'],
  },
  {
    id: 'bu-learn-char-bi',
    src: buLearnCharBi,
    texts: ['鼻', '鼻。'],
  },
  {
    id: 'bu-learn-char-zi',
    src: buLearnCharZi,
    texts: ['子', '子。'],
  },
  {
    id: 'bu-learn-sentence',
    src: buLearnSentence,
    texts: ['记住这句话：不要哭鼻子。'],
  },
  {
    id: 'bu-learn-final',
    src: buLearnFinal,
    texts: ['子。不要哭鼻子！拼好啦！'],
  },
  {
    id: 'bu-word-buyao',
    src: buWordBuyao,
    texts: ['不要'],
  },
  {
    id: 'bu-practice-listen',
    src: buPracticeListen,
    texts: ['听一听：不要的“不”字。请把它找出来。'],
  },
  {
    id: 'bu-practice-picture',
    src: buPracticePicture,
    texts: ['这是摆手摇头说“不”的样子。请找出“不”字。'],
  },
  {
    id: 'bu-practice-shape',
    src: buPracticeShape,
    texts: ['看字形：上面一横，往左一撇，中间一竖，右边一点。哪个是“不”字？'],
  },
  {
    id: 'bu-correct',
    src: buCorrect,
    texts: ['答对了，这是「不」字。'],
  },
  {
    id: 'bu-write-speech',
    src: buWriteSpeech,
    texts: ['记住不要的“不”：先写上面一横，再往左撇下来，然后写中间一竖，最后右边点上一点。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'bu-write-done',
    src: buWriteDone,
    texts: ['「不」写出来了'],
  },
  {
    id: 'bu-speak-char',
    src: buSpeakChar,
    texts: ['请说 不。', '请说 不'],
  },
  {
    id: 'bu-speak-word',
    src: buSpeakWord,
    texts: ['请说 不要。', '请说 不要'],
  },
  {
    id: 'bu-speak-sentence',
    src: buSpeakSentence,
    texts: ['请说 不要哭鼻子。', '请说 不要哭鼻子'],
  },
  {
    id: 'bu-speak-target-sentence',
    src: buSpeakTargetSentence,
    texts: ['不要哭鼻子。', '不要哭鼻子'],
  },
  {
    id: 'bu-result',
    src: buResult,
    texts: ['太棒了！你已经认识不要的“不”字，还会读不要啦！'],
  },
]

export default voiceClips
