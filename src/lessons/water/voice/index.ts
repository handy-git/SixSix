import type { VoiceClip } from '@/audio/voice/types'

import waterChar from './water-char.wav'
import waterCorrect from './water-correct.wav'
import waterLearnCharHe from './water-learn-char-he.wav'
import waterLearnCharWu from './water-learn-char-wu.wav'
import waterLearnCharYa from './water-learn-char-ya.wav'
import waterLearnFinal from './water-learn-final.wav'
import waterLearnIntro from './water-learn-intro.wav'
import waterLearnSentence from './water-learn-sentence.wav'
import waterPlayDone from './water-play-done.wav'
import waterPlaySpeech from './water-play-speech.wav'
import waterPracticeListen from './water-practice-listen.wav'
import waterPracticePicture from './water-practice-picture.wav'
import waterPracticeShape from './water-practice-shape.wav'
import waterPracticeWrongListen from './water-practice-wrong-listen.wav'
import waterPracticeWrongPicture from './water-practice-wrong-picture.wav'
import waterPracticeWrongShape from './water-practice-wrong-shape.wav'
import waterResult from './water-result.wav'
import waterSpeakChar from './water-speak-char.wav'
import waterSpeakSentence from './water-speak-sentence.wav'
import waterSpeakTargetSentence from './water-speak-target-sentence.wav'
import waterSpeakWord from './water-speak-word.wav'
import waterStroke1 from './water-stroke-1.wav'
import waterStroke2 from './water-stroke-2.wav'
import waterStroke3 from './water-stroke-3.wav'
import waterStroke4 from './water-stroke-4.wav'
import waterWordDrink from './water-word-drink.wav'
import waterWordFruit from './water-word-fruit.wav'
import waterWriteDone from './water-write-done.wav'
import waterWriteSpeech from './water-write-speech.wav'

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
    id: 'water-word-fruit',
    src: waterWordFruit,
    texts: ['水果'],
  },
  { id: 'water-stroke-1', src: waterStroke1, texts: ['第一笔，竖钩'] },
  { id: 'water-stroke-2', src: waterStroke2, texts: ['第二笔，横撇'] },
  { id: 'water-stroke-3', src: waterStroke3, texts: ['第三笔，撇'] },
  { id: 'water-stroke-4', src: waterStroke4, texts: ['第四笔，捺'] },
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
    id: 'water-practice-wrong-listen',
    src: waterPracticeWrongListen,
    texts: ['听水滴声：找出「水」'],
  },
  {
    id: 'water-practice-wrong-picture',
    src: waterPracticeWrongPicture,
    texts: ['看图找字：瓶子里的水'],
  },
  {
    id: 'water-practice-wrong-shape',
    src: waterPracticeWrongShape,
    texts: ['看字形找字：竖钩加水花'],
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
