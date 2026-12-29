import type { VoiceClip } from '@/audio/voice/types'

import severalChar from './several-char.mp3'
import severalCorrect from './several-correct.mp3'
import severalLearnCharGe from './several-learn-char-ge.mp3'
import severalLearnCharLi from './several-learn-char-li.mp3'
import severalLearnCharShang from './several-learn-char-shang.mp3'
import severalLearnCharYou from './several-learn-char-you.mp3'
import severalLearnCharZhuo from './several-learn-char-zhuo.mp3'
import severalLearnFinal from './several-learn-final.mp3'
import severalLearnIntro from './several-learn-intro.mp3'
import severalLearnSentence from './several-learn-sentence.mp3'
import severalPlayDone from './several-play-done.mp3'
import severalPlaySpeech from './several-play-speech.mp3'
import severalPracticeListen from './several-practice-listen.mp3'
import severalPracticePicture from './several-practice-picture.mp3'
import severalPracticeShape from './several-practice-shape.mp3'
import severalResult from './several-result.mp3'
import severalSpeakChar from './several-speak-char.mp3'
import severalSpeakSentence from './several-speak-sentence.mp3'
import severalSpeakTargetSentence from './several-speak-target-sentence.mp3'
import severalSpeakWord from './several-speak-word.mp3'
import severalWordJige from './several-word-jige.mp3'
import severalWriteDone from './several-write-done.mp3'
import severalWriteSpeech from './several-write-speech.mp3'

/** 「几」字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'several-char',
    src: severalChar,
    texts: ['几', '几。'],
  },
  {
    id: 'several-correct',
    src: severalCorrect,
    texts: ['答对了，这是「几」字。'],
  },
  {
    id: 'several-word-jige',
    src: severalWordJige,
    texts: ['几个'],
  },
  {
    id: 'several-play-speech',
    src: severalPlaySpeech,
    texts: ['小桌子上摆着几个小果子！点一点小果子，数一数有几个，跟着读一遍“几”。'],
  },
  {
    id: 'several-play-done',
    src: severalPlayDone,
    texts: ['果子都数过啦！这就是几个的“几”。'],
  },
  {
    id: 'several-learn-intro',
    src: severalLearnIntro,
    texts: ['看一遍「几」怎么写。几，几个的几。先写一撇，再写横折弯钩。'],
  },
  {
    id: 'several-learn-char-zhuo',
    src: severalLearnCharZhuo,
    texts: ['桌', '桌。'],
  },
  {
    id: 'several-learn-char-shang',
    src: severalLearnCharShang,
    texts: ['上', '上。'],
  },
  {
    id: 'several-learn-char-you',
    src: severalLearnCharYou,
    texts: ['有', '有。'],
  },
  {
    id: 'several-learn-char-ge',
    src: severalLearnCharGe,
    texts: ['个', '个。'],
  },
  {
    id: 'several-learn-char-li',
    src: severalLearnCharLi,
    texts: ['梨', '梨。'],
  },
  {
    id: 'several-learn-sentence',
    src: severalLearnSentence,
    texts: ['记住这句话：桌上有几个梨。'],
  },
  {
    id: 'several-learn-final',
    src: severalLearnFinal,
    texts: ['梨。桌上有几个梨！拼好啦！'],
  },
  {
    id: 'several-practice-listen',
    src: severalPracticeListen,
    texts: ['听一听：几个的“几”字。请把它找出来。'],
  },
  {
    id: 'several-practice-picture',
    src: severalPracticePicture,
    texts: ['这是桌子上摆着的小果子。请找出几个的“几”字。'],
  },
  {
    id: 'several-practice-shape',
    src: severalPracticeShape,
    texts: ['看字形：左边一撇，右边横折弯钩。哪个是“几”字？'],
  },
  {
    id: 'several-write-speech',
    src: severalWriteSpeech,
    texts: ['记住几个的“几”：先写一撇，再写横折弯钩。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'several-write-done',
    src: severalWriteDone,
    texts: ['「几」写出来了'],
  },
  {
    id: 'several-speak-char',
    src: severalSpeakChar,
    texts: ['请说 几。', '请说 几'],
  },
  {
    id: 'several-speak-word',
    src: severalSpeakWord,
    texts: ['请说 几个。', '请说 几个'],
  },
  {
    id: 'several-speak-sentence',
    src: severalSpeakSentence,
    texts: ['请说 桌上有几个梨。', '请说 桌上有几个梨'],
  },
  {
    id: 'several-speak-target-sentence',
    src: severalSpeakTargetSentence,
    texts: ['桌上有几个梨。', '桌上有几个梨'],
  },
  {
    id: 'several-result',
    src: severalResult,
    texts: ['太棒了！你已经认识了几个的“几”字，还会读几个啦！'],
  },
]

export default voiceClips
