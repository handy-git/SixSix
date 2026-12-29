import type { VoiceClip } from '@/audio/voice/types'

import flowerChar from './flower-char.mp3'
import flowerCorrect from './flower-correct.mp3'
import flowerLearnCharLi from './flower-learn-char-li.mp3'
import flowerLearnCharXiao from './flower-learn-char-xiao.mp3'
import flowerLearnCharYou from './flower-learn-char-you.mp3'
import flowerLearnCharYuan from './flower-learn-char-yuan.mp3'
import flowerLearnFinal from './flower-learn-final.mp3'
import flowerLearnIntro from './flower-learn-intro.mp3'
import flowerLearnSentence from './flower-learn-sentence.mp3'
import flowerPlayDone from './flower-play-done.mp3'
import flowerPlaySpeech from './flower-play-speech.mp3'
import flowerPracticeListen from './flower-practice-listen.mp3'
import flowerPracticePicture from './flower-practice-picture.mp3'
import flowerPracticeShape from './flower-practice-shape.mp3'
import flowerResult from './flower-result.mp3'
import flowerSpeakChar from './flower-speak-char.mp3'
import flowerSpeakSentence from './flower-speak-sentence.mp3'
import flowerSpeakTargetSentence from './flower-speak-target-sentence.mp3'
import flowerSpeakWord from './flower-speak-word.mp3'
import flowerWordDuo from './flower-word-duo.mp3'
import flowerWriteDone from './flower-write-done.mp3'
import flowerWriteSpeech from './flower-write-speech.mp3'

/** 花字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'flower-char',
    src: flowerChar,
    texts: ['花', '花。'],
  },
  {
    id: 'flower-correct',
    src: flowerCorrect,
    texts: ['答对了，这是「花」字。'],
  },
  {
    id: 'flower-word-duo',
    src: flowerWordDuo,
    texts: ['花朵'],
  },
  {
    id: 'flower-play-speech',
    src: flowerPlaySpeech,
    texts: ['花园里开着三朵小花。点一点花朵，把它采下来送给小狐狸，跟着读一遍“花”。'],
  },
  {
    id: 'flower-play-done',
    src: flowerPlayDone,
    texts: ['三朵小花都送到啦！这就是花朵的“花”。'],
  },
  {
    id: 'flower-learn-intro',
    src: flowerLearnIntro,
    texts: ['看一遍「花」怎么写。花，花朵的花。上面是草字头，下面是化。'],
  },
  {
    id: 'flower-learn-char-yuan',
    src: flowerLearnCharYuan,
    texts: ['园', '园。'],
  },
  {
    id: 'flower-learn-char-li',
    src: flowerLearnCharLi,
    texts: ['里', '里。'],
  },
  {
    id: 'flower-learn-char-you',
    src: flowerLearnCharYou,
    texts: ['有', '有。'],
  },
  {
    id: 'flower-learn-char-xiao',
    src: flowerLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'flower-learn-sentence',
    src: flowerLearnSentence,
    texts: ['记住这句话：花园里有小花。'],
  },
  {
    id: 'flower-learn-final',
    src: flowerLearnFinal,
    texts: ['花。花园里有小花！拼好啦！'],
  },
  {
    id: 'flower-practice-listen',
    src: flowerPracticeListen,
    texts: ['听一听：花朵的“花”字。请把它找出来。'],
  },
  {
    id: 'flower-practice-picture',
    src: flowerPracticePicture,
    texts: ['花园里开着漂亮的小花。请找出花朵的“花”字。'],
  },
  {
    id: 'flower-practice-shape',
    src: flowerPracticeShape,
    texts: ['看字形：上面是草字头，下面是“化”。哪个是花朵的“花”字？'],
  },
  {
    id: 'flower-write-speech',
    src: flowerWriteSpeech,
    texts: ['记住花朵的“花”：上面是草字头，下面是化。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'flower-write-done',
    src: flowerWriteDone,
    texts: ['「花」写出来了'],
  },
  {
    id: 'flower-speak-char',
    src: flowerSpeakChar,
    texts: ['请说 花。', '请说 花'],
  },
  {
    id: 'flower-speak-word',
    src: flowerSpeakWord,
    texts: ['请说 花朵。', '请说 花朵'],
  },
  {
    id: 'flower-speak-sentence',
    src: flowerSpeakSentence,
    texts: ['请说 花园里有小花。', '请说 花园里有小花'],
  },
  {
    id: 'flower-speak-target-sentence',
    src: flowerSpeakTargetSentence,
    texts: ['花园里有小花。', '花园里有小花'],
  },
  {
    id: 'flower-result',
    src: flowerResult,
    texts: ['太棒了！你已经认识了花朵的“花”字，还会读花朵啦！'],
  },
]

export default voiceClips
