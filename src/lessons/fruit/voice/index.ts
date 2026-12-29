import type { VoiceClip } from '@/audio/voice/types'

import fruitChar from './fruit-char.mp3'
import fruitCorrect from './fruit-correct.mp3'
import fruitLearnCharJie from './fruit-learn-char-jie.mp3'
import fruitLearnCharMan from './fruit-learn-char-man.mp3'
import fruitLearnCharShang from './fruit-learn-char-shang.mp3'
import fruitLearnCharShu from './fruit-learn-char-shu.mp3'
import fruitLearnCharZi from './fruit-learn-char-zi.mp3'
import fruitLearnFinal from './fruit-learn-final.mp3'
import fruitLearnIntro from './fruit-learn-intro.mp3'
import fruitLearnSentence from './fruit-learn-sentence.mp3'
import fruitPlayDone from './fruit-play-done.mp3'
import fruitPlaySpeech from './fruit-play-speech.mp3'
import fruitPracticeListen from './fruit-practice-listen.mp3'
import fruitPracticePicture from './fruit-practice-picture.mp3'
import fruitPracticeShape from './fruit-practice-shape.mp3'
import fruitResult from './fruit-result.mp3'
import fruitSpeakChar from './fruit-speak-char.mp3'
import fruitSpeakSentence from './fruit-speak-sentence.mp3'
import fruitSpeakTargetSentence from './fruit-speak-target-sentence.mp3'
import fruitSpeakWord from './fruit-speak-word.mp3'
import fruitWordShuiguo from './fruit-word-shuiguo.mp3'
import fruitWriteDone from './fruit-write-done.mp3'
import fruitWriteSpeech from './fruit-write-speech.mp3'

/** 果字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'fruit-char',
    src: fruitChar,
    texts: ['果', '果。'],
  },
  {
    id: 'fruit-correct',
    src: fruitCorrect,
    texts: ['答对了，这是「果」字。'],
  },
  {
    id: 'fruit-word-shuiguo',
    src: fruitWordShuiguo,
    texts: ['水果'],
  },
  {
    id: 'fruit-play-speech',
    src: fruitPlaySpeech,
    texts: ['果园里的果子熟啦！点一点果子，把它们收进小篮子里，跟着读一遍水果的「果」。'],
  },
  {
    id: 'fruit-play-done',
    src: fruitPlayDone,
    texts: ['三个果子都收进篮子啦！它们都是水果的果。'],
  },
  {
    id: 'fruit-learn-intro',
    src: fruitLearnIntro,
    texts: ['看一遍「果」怎么写。果，水果的果。上面是田，下面是木，果子长在木头上。'],
  },
  {
    id: 'fruit-learn-char-shu',
    src: fruitLearnCharShu,
    texts: ['树', '树。'],
  },
  {
    id: 'fruit-learn-char-shang',
    src: fruitLearnCharShang,
    texts: ['上', '上。'],
  },
  {
    id: 'fruit-learn-char-jie',
    src: fruitLearnCharJie,
    texts: ['结', '结。'],
  },
  {
    id: 'fruit-learn-char-man',
    src: fruitLearnCharMan,
    texts: ['满', '满。'],
  },
  {
    id: 'fruit-learn-char-zi',
    src: fruitLearnCharZi,
    texts: ['子', '子。'],
  },
  {
    id: 'fruit-learn-sentence',
    src: fruitLearnSentence,
    texts: ['记住这句话：树上结满果子。'],
  },
  {
    id: 'fruit-learn-final',
    src: fruitLearnFinal,
    texts: ['子。树上结满果子！拼好啦！'],
  },
  {
    id: 'fruit-practice-listen',
    src: fruitPracticeListen,
    texts: ['听一听：水果的“果”字。请把它找出来。'],
  },
  {
    id: 'fruit-practice-picture',
    src: fruitPracticePicture,
    texts: ['这是果子。请找出水果的“果”字。'],
  },
  {
    id: 'fruit-practice-shape',
    src: fruitPracticeShape,
    texts: ['看字形：上面是“田”，下面是“木”。哪个是水果的“果”字？'],
  },
  {
    id: 'fruit-write-speech',
    src: fruitWriteSpeech,
    texts: ['记住水果的“果”：上面是田，下面是木。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'fruit-write-done',
    src: fruitWriteDone,
    texts: ['「果」写出来了'],
  },
  {
    id: 'fruit-speak-char',
    src: fruitSpeakChar,
    texts: ['请说 果。', '请说 果'],
  },
  {
    id: 'fruit-speak-word',
    src: fruitSpeakWord,
    texts: ['请说 水果。', '请说 水果'],
  },
  {
    id: 'fruit-speak-sentence',
    src: fruitSpeakSentence,
    texts: ['请说 树上结满果子。', '请说 树上结满果子'],
  },
  {
    id: 'fruit-speak-target-sentence',
    src: fruitSpeakTargetSentence,
    texts: ['树上结满果子。', '树上结满果子'],
  },
  {
    id: 'fruit-result',
    src: fruitResult,
    texts: ['太棒了！你已经认识了水果的“果”字，还会读水果啦！'],
  },
]

export default voiceClips
