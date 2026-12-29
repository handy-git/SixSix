import type { VoiceClip } from '@/audio/voice/types'

import geChar from './ge-char.mp3'
import geCorrect from './ge-correct.mp3'
import geWord from './ge-word.mp3'
import gePlaySpeech from './ge-play-speech.mp3'
import gePlayDone from './ge-play-done.mp3'
import geLearnIntro from './ge-learn-intro.mp3'
import geLearnCharYi from './ge-learn-char-yi.mp3'
import geLearnCharHong from './ge-learn-char-hong.mp3'
import geLearnCharPing from './ge-learn-char-ping.mp3'
import geLearnCharGuo from './ge-learn-char-guo.mp3'
import geLearnSentence from './ge-learn-sentence.mp3'
import geLearnFinal from './ge-learn-final.mp3'
import gePracticeListen from './ge-practice-listen.mp3'
import gePracticePicture from './ge-practice-picture.mp3'
import gePracticeShape from './ge-practice-shape.mp3'
import geWriteSpeech from './ge-write-speech.mp3'
import geWriteDone from './ge-write-done.mp3'
import geSpeakChar from './ge-speak-char.mp3'
import geSpeakWord from './ge-speak-word.mp3'
import geSpeakSentence from './ge-speak-sentence.mp3'
import geSpeakTargetSentence from './ge-speak-target-sentence.mp3'
import geResult from './ge-result.mp3'

/** 个字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'ge-char',
    src: geChar,
    texts: ['个', '个。'],
  },
  {
    id: 'ge-correct',
    src: geCorrect,
    texts: ['答对了，这是「个」字。'],
  },
  {
    id: 'ge-word',
    src: geWord,
    texts: ['一个'],
  },
  {
    id: 'ge-play-speech',
    src: gePlaySpeech,
    texts: ['草地上有几个果子。点一个，数一个，跟着读一遍“个”。'],
  },
  {
    id: 'ge-play-done',
    src: gePlayDone,
    texts: ['三个果子都数到啦！一个、两个、三个，这就是“个”。'],
  },
  {
    id: 'ge-learn-intro',
    src: geLearnIntro,
    texts: ['看一遍「个」怎么写。个，一个两个的个。上面是人字头，下面一竖。'],
  },
  {
    id: 'ge-learn-char-yi',
    src: geLearnCharYi,
    texts: ['一', '一。'],
  },
  {
    id: 'ge-learn-char-hong',
    src: geLearnCharHong,
    texts: ['红', '红。'],
  },
  {
    id: 'ge-learn-char-ping',
    src: geLearnCharPing,
    texts: ['苹', '苹。'],
  },
  {
    id: 'ge-learn-char-guo',
    src: geLearnCharGuo,
    texts: ['果', '果。'],
  },
  {
    id: 'ge-learn-sentence',
    src: geLearnSentence,
    texts: ['记住这句话：一个红苹果。'],
  },
  {
    id: 'ge-learn-final',
    src: geLearnFinal,
    texts: ['果。一个红苹果！拼好啦！'],
  },
  {
    id: 'ge-practice-listen',
    src: gePracticeListen,
    texts: ['听一听：一个两个的“个”字。请把它找出来。'],
  },
  {
    id: 'ge-practice-picture',
    src: gePracticePicture,
    texts: ['这里有一个果子。请找出“个”字。'],
  },
  {
    id: 'ge-practice-shape',
    src: gePracticeShape,
    texts: ['看字形：上面是人字头“人”，下面一竖。哪个是“个”字？'],
  },
  {
    id: 'ge-write-speech',
    src: geWriteSpeech,
    texts: ['记住一个两个的“个”：先写撇，再写捺，最后写一竖。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'ge-write-done',
    src: geWriteDone,
    texts: ['「个」写出来了'],
  },
  {
    id: 'ge-speak-char',
    src: geSpeakChar,
    texts: ['请说 个。', '请说 个'],
  },
  {
    id: 'ge-speak-word',
    src: geSpeakWord,
    texts: ['请说 一个。', '请说 一个'],
  },
  {
    id: 'ge-speak-sentence',
    src: geSpeakSentence,
    texts: ['请说 一个红苹果。', '请说 一个红苹果'],
  },
  {
    id: 'ge-speak-target-sentence',
    src: geSpeakTargetSentence,
    texts: ['一个红苹果。', '一个红苹果'],
  },
  {
    id: 'ge-result',
    src: geResult,
    texts: ['太棒了！你已经认识了一个两个的“个”字，还会读“一个”啦！'],
  },
]

export default voiceClips
