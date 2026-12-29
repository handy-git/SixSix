import type { VoiceClip } from '@/audio/voice/types'

import duoChar from './duo-char.mp3'
import duoCorrect from './duo-correct.mp3'
import duoLearnCharDa from './duo-learn-char-da.mp3'
import duoLearnCharHong from './duo-learn-char-hong.mp3'
import duoLearnCharHua from './duo-learn-char-hua.mp3'
import duoLearnCharYi from './duo-learn-char-yi.mp3'
import duoLearnFinal from './duo-learn-final.mp3'
import duoLearnIntro from './duo-learn-intro.mp3'
import duoLearnSentence from './duo-learn-sentence.mp3'
import duoPlayDone from './duo-play-done.mp3'
import duoPlaySpeech from './duo-play-speech.mp3'
import duoPracticeListen from './duo-practice-listen.mp3'
import duoPracticePicture from './duo-practice-picture.mp3'
import duoPracticeShape from './duo-practice-shape.mp3'
import duoResult from './duo-result.mp3'
import duoSpeakChar from './duo-speak-char.mp3'
import duoSpeakSentence from './duo-speak-sentence.mp3'
import duoSpeakTargetSentence from './duo-speak-target-sentence.mp3'
import duoSpeakWord from './duo-speak-word.mp3'
import duoWordDuoduo from './duo-word-duoduo.mp3'
import duoWriteDone from './duo-write-done.mp3'
import duoWriteSpeech from './duo-write-speech.mp3'

/** 花朵字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'duo-char',
    src: duoChar,
    texts: ['朵', '朵。'],
  },
  {
    id: 'duo-correct',
    src: duoCorrect,
    texts: ['答对了，这是「朵」字。'],
  },
  {
    id: 'duo-word-duoduo',
    src: duoWordDuoduo,
    texts: ['花朵'],
  },
  {
    id: 'duo-play-speech',
    src: duoPlaySpeech,
    texts: ['草地上开了三朵小花！点一朵摘下来，送给狐狸老师吧，每送一朵就跟着读一遍花朵的「朵」。'],
  },
  {
    id: 'duo-play-done',
    src: duoPlayDone,
    texts: ['三朵小花都送出去啦！它们都是花朵的朵。'],
  },
  {
    id: 'duo-learn-intro',
    src: duoLearnIntro,
    texts: ['看一遍「朵」怎么写。朵，花朵的朵。上面是几字，下面是木字，像用小木头托着一朵花。'],
  },
  {
    id: 'duo-learn-char-yi',
    src: duoLearnCharYi,
    texts: ['一', '一。'],
  },
  {
    id: 'duo-learn-char-da',
    src: duoLearnCharDa,
    texts: ['大', '大。'],
  },
  {
    id: 'duo-learn-char-hong',
    src: duoLearnCharHong,
    texts: ['红', '红。'],
  },
  {
    id: 'duo-learn-char-hua',
    src: duoLearnCharHua,
    texts: ['花', '花。'],
  },
  {
    id: 'duo-learn-sentence',
    src: duoLearnSentence,
    texts: ['记住这句话：一朵大红花。'],
  },
  {
    id: 'duo-learn-final',
    src: duoLearnFinal,
    texts: ['花。一朵大红花！拼好啦！'],
  },
  {
    id: 'duo-practice-listen',
    src: duoPracticeListen,
    texts: ['听一听：花朵的“朵”字。请把它找出来。'],
  },
  {
    id: 'duo-practice-picture',
    src: duoPracticePicture,
    texts: ['这是一朵大红花。请找出花朵的“朵”字。'],
  },
  {
    id: 'duo-practice-shape',
    src: duoPracticeShape,
    texts: ['看字形：上面是“几”，下面是“木”。哪个是花朵的“朵”字？'],
  },
  {
    id: 'duo-write-speech',
    src: duoWriteSpeech,
    texts: ['记住花朵的“朵”：先写上面的撇和横折弯，再写下面木字的横、竖、撇、捺。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'duo-write-done',
    src: duoWriteDone,
    texts: ['「朵」写出来了'],
  },
  {
    id: 'duo-speak-char',
    src: duoSpeakChar,
    texts: ['请说 朵。', '请说 朵'],
  },
  {
    id: 'duo-speak-word',
    src: duoSpeakWord,
    texts: ['请说 花朵。', '请说 花朵'],
  },
  {
    id: 'duo-speak-sentence',
    src: duoSpeakSentence,
    texts: ['请说 天上一朵白云。', '请说 天上一朵白云'],
  },
  {
    id: 'duo-speak-target-sentence',
    src: duoSpeakTargetSentence,
    texts: ['天上一朵白云。', '天上一朵白云'],
  },
  {
    id: 'duo-result',
    src: duoResult,
    texts: ['太棒了！你已经认识了花朵的“朵”字，还会读花朵啦！'],
  },
]

export default voiceClips
