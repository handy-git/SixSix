import type { VoiceClip } from '@/audio/voice/types'

import waterChar from './water-char.mp3'
import waterCorrect from './water-correct.mp3'
import waterLearnCharHe from './water-learn-char-he.mp3'
import waterLearnCharWu from './water-learn-char-wu.mp3'
import waterLearnCharYa from './water-learn-char-ya.mp3'
import waterLearnFinal from './water-learn-final.mp3'
import waterLearnIntro from './water-learn-intro.mp3'
import waterLearnSentence from './water-learn-sentence.mp3'
import waterPlayDone from './water-play-done.mp3'
import waterPlaySpeech from './water-play-speech.mp3'
import waterPracticeListen from './water-practice-listen.mp3'
import waterPracticePicture from './water-practice-picture.mp3'
import waterPracticeShape from './water-practice-shape.mp3'
import waterResult from './water-result.mp3'
import waterSpeakChar from './water-speak-char.mp3'
import waterSpeakSentence from './water-speak-sentence.mp3'
import waterSpeakTargetSentence from './water-speak-target-sentence.mp3'
import waterSpeakWord from './water-speak-word.mp3'
import waterWordDrink from './water-word-drink.mp3'
import waterWriteDone from './water-write-done.mp3'
import waterWriteSpeech from './water-write-speech.mp3'

/** 乌鸦喝水字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'water-char',
    src: waterChar,
    texts: ['水', '水。'],
  },
  {
    id: 'water-correct',
    src: waterCorrect,
    texts: ['答对了，这是「水」字。'],
  },
  {
    id: 'water-word-drink',
    src: waterWordDrink,
    texts: ['喝水'],
  },
  {
    id: 'water-play-speech',
    src: waterPlaySpeech,
    texts: ['乌鸦口渴了，想喝瓶子里的水。把石子丢进瓶子，水就会升上来啦！'],
  },
  {
    id: 'water-play-done',
    src: waterPlayDone,
    texts: ['水涨上来啦！乌鸦喝到水了，这就是喝水的水。'],
  },
  {
    id: 'water-learn-intro',
    src: waterLearnIntro,
    texts: ['看一遍「水」怎么写。水，喝水的水。中间是竖钩，左边横撇，右边撇和捺。'],
  },
  {
    id: 'water-learn-char-wu',
    src: waterLearnCharWu,
    texts: ['乌', '乌。'],
  },
  {
    id: 'water-learn-char-ya',
    src: waterLearnCharYa,
    texts: ['鸦', '鸦。'],
  },
  {
    id: 'water-learn-char-he',
    src: waterLearnCharHe,
    texts: ['喝', '喝。'],
  },
  {
    id: 'water-learn-sentence',
    src: waterLearnSentence,
    texts: ['记住这句话：乌鸦喝水。'],
  },
  {
    id: 'water-learn-final',
    src: waterLearnFinal,
    texts: ['水。乌鸦喝水！拼好啦！'],
  },
  {
    id: 'water-practice-listen',
    src: waterPracticeListen,
    texts: ['听，滴水的声音。请找出「水」字。'],
  },
  {
    id: 'water-practice-picture',
    src: waterPracticePicture,
    texts: ['瓶子里有水，乌鸦靠它解了渴。请找出「水」字。'],
  },
  {
    id: 'water-practice-shape',
    src: waterPracticeShape,
    texts: ['看字形：中间竖钩，两边水花。哪个是「水」字？'],
  },
  {
    id: 'water-write-speech',
    src: waterWriteSpeech,
    texts: ['记住喝水的“水”：中间竖钩，左边横撇，右边撇和捺。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'water-write-done',
    src: waterWriteDone,
    texts: ['「水」写出来了'],
  },
  {
    id: 'water-speak-char',
    src: waterSpeakChar,
    texts: ['请说 水。', '请说 水'],
  },
  {
    id: 'water-speak-word',
    src: waterSpeakWord,
    texts: ['请说 喝水。', '请说 喝水'],
  },
  {
    id: 'water-speak-sentence',
    src: waterSpeakSentence,
    texts: ['请说 乌鸦喝水。', '请说 乌鸦喝水'],
  },
  {
    id: 'water-speak-target-sentence',
    src: waterSpeakTargetSentence,
    texts: ['乌鸦喝水。', '乌鸦喝水'],
  },
  {
    id: 'water-result',
    src: waterResult,
    texts: ['太棒了！你已经认识了水！'],
  },
]

export default voiceClips
