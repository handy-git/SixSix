import type { VoiceClip } from '@/audio/voice/types'

import fatherChar from './father-char.mp3'
import fatherCorrect from './father-correct.mp3'
import fatherLearnCharAi from './father-learn-char-ai.mp3'
import fatherLearnCharBao from './father-learn-char-bao.mp3'
import fatherLearnCharQin from './father-learn-char-qin.mp3'
import fatherLearnFinal from './father-learn-final.mp3'
import fatherLearnIntro from './father-learn-intro.mp3'
import fatherLearnSentence from './father-learn-sentence.mp3'
import fatherPlayDone from './father-play-done.mp3'
import fatherPlaySpeech from './father-play-speech.mp3'
import fatherPracticeListen from './father-practice-listen.mp3'
import fatherPracticePicture from './father-practice-picture.mp3'
import fatherPracticeShape from './father-practice-shape.mp3'
import fatherResult from './father-result.mp3'
import fatherSpeakChar from './father-speak-char.mp3'
import fatherSpeakSentence from './father-speak-sentence.mp3'
import fatherSpeakTargetSentence from './father-speak-target-sentence.mp3'
import fatherSpeakWord from './father-speak-word.mp3'
import fatherWordFuqin from './father-word-fuqin.mp3'
import fatherWriteDone from './father-write-done.mp3'
import fatherWriteSpeech from './father-write-speech.mp3'

/** 父字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'father-char',
    src: fatherChar,
    texts: ['父', '父。'],
  },
  {
    id: 'father-play-speech',
    src: fatherPlaySpeech,
    texts: ['爸爸要和宝贝玩啦！点一点飘着的小爱心，送给爸爸，跟着读一遍“父”。'],
  },
  {
    id: 'father-play-done',
    src: fatherPlayDone,
    texts: ['爸爸把宝贝举高高！这就是爸爸的“父”。'],
  },
  {
    id: 'father-learn-intro',
    src: fatherLearnIntro,
    texts: ['看一遍「父」怎么写。父，爸爸的父。上面先写撇，再写点，接着写长撇，最后一捺舒舒展展。'],
  },
  {
    id: 'father-learn-char-qin',
    src: fatherLearnCharQin,
    texts: ['亲', '亲。'],
  },
  {
    id: 'father-learn-char-ai',
    src: fatherLearnCharAi,
    texts: ['爱', '爱。'],
  },
  {
    id: 'father-learn-char-bao',
    src: fatherLearnCharBao,
    texts: ['宝', '宝。'],
  },
  {
    id: 'father-learn-sentence',
    src: fatherLearnSentence,
    texts: ['记住这句话：父亲爱宝宝。'],
  },
  {
    id: 'father-learn-final',
    src: fatherLearnFinal,
    texts: ['宝。父亲爱宝宝！拼好啦！'],
  },
  {
    id: 'father-word-fuqin',
    src: fatherWordFuqin,
    texts: ['父亲'],
  },
  {
    id: 'father-practice-listen',
    src: fatherPracticeListen,
    texts: ['听一听：爸爸的“父”字。请把它找出来。'],
  },
  {
    id: 'father-practice-picture',
    src: fatherPracticePicture,
    texts: ['这是张开手臂抱宝贝的爸爸。请找出“父”字。'],
  },
  {
    id: 'father-practice-shape',
    src: fatherPracticeShape,
    texts: ['看字形：上面一撇一点，下面一撇一捺像张开的手臂。哪个是“父”字？'],
  },
  {
    id: 'father-correct',
    src: fatherCorrect,
    texts: ['答对了，这是「父」字。'],
  },
  {
    id: 'father-write-speech',
    src: fatherWriteSpeech,
    texts: ['记住爸爸的“父”：先写左边的撇，再写右边的点，接着写长撇，最后一捺舒展开。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'father-write-done',
    src: fatherWriteDone,
    texts: ['「父」写出来了'],
  },
  {
    id: 'father-speak-char',
    src: fatherSpeakChar,
    texts: ['请说 父。', '请说 父'],
  },
  {
    id: 'father-speak-word',
    src: fatherSpeakWord,
    texts: ['请说 父亲。', '请说 父亲'],
  },
  {
    id: 'father-speak-sentence',
    src: fatherSpeakSentence,
    texts: ['请说 父亲爱宝宝。', '请说 父亲爱宝宝'],
  },
  {
    id: 'father-speak-target-sentence',
    src: fatherSpeakTargetSentence,
    texts: ['父亲爱宝宝。', '父亲爱宝宝'],
  },
  {
    id: 'father-result',
    src: fatherResult,
    texts: ['太棒了！你已经认识爸爸的“父”字，还会读父亲啦！'],
  },
]

export default voiceClips
