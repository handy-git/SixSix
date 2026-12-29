import type { VoiceClip } from '@/audio/voice/types'

import hitChar from './hit-char.mp3'
import hitCorrect from './hit-correct.mp3'
import hitLearnCharMen from './hit-learn-char-men.mp3'
import hitLearnCharQi from './hit-learn-char-qi.mp3'
import hitLearnCharQiu from './hit-learn-char-qiu.mp3'
import hitLearnCharWo from './hit-learn-char-wo.mp3'
import hitLearnCharYi from './hit-learn-char-yi.mp3'
import hitLearnFinal from './hit-learn-final.mp3'
import hitLearnIntro from './hit-learn-intro.mp3'
import hitLearnSentence from './hit-learn-sentence.mp3'
import hitPlayDone from './hit-play-done.mp3'
import hitPlaySpeech from './hit-play-speech.mp3'
import hitPracticeListen from './hit-practice-listen.mp3'
import hitPracticePicture from './hit-practice-picture.mp3'
import hitPracticeShape from './hit-practice-shape.mp3'
import hitResult from './hit-result.mp3'
import hitSpeakChar from './hit-speak-char.mp3'
import hitSpeakSentence from './hit-speak-sentence.mp3'
import hitSpeakTargetSentence from './hit-speak-target-sentence.mp3'
import hitSpeakWord from './hit-speak-word.mp3'
import hitWordDaqiu from './hit-word-daqiu.mp3'
import hitWriteDone from './hit-write-done.mp3'
import hitWriteSpeech from './hit-write-speech.mp3'

/** 「打」字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'hit-char',
    src: hitChar,
    texts: ['打', '打。'],
  },
  {
    id: 'hit-correct',
    src: hitCorrect,
    texts: ['答对了，这是「打」字。'],
  },
  {
    id: 'hit-word-daqiu',
    src: hitWordDaqiu,
    texts: ['打球'],
  },
  {
    id: 'hit-play-speech',
    src: hitPlaySpeech,
    texts: ['皮球飞过来啦！点一点皮球，用小球拍把它打出去，跟着读一遍“打”。'],
  },
  {
    id: 'hit-play-done',
    src: hitPlayDone,
    texts: ['三个皮球都打出去啦！这就是打球的“打”。'],
  },
  {
    id: 'hit-learn-intro',
    src: hitLearnIntro,
    texts: ['看一遍「打」怎么写。打，打球的打。左边是提手旁，右边是丁。'],
  },
  {
    id: 'hit-learn-char-wo',
    src: hitLearnCharWo,
    texts: ['我', '我。'],
  },
  {
    id: 'hit-learn-char-men',
    src: hitLearnCharMen,
    texts: ['们', '们。'],
  },
  {
    id: 'hit-learn-char-yi',
    src: hitLearnCharYi,
    texts: ['一', '一。'],
  },
  {
    id: 'hit-learn-char-qi',
    src: hitLearnCharQi,
    texts: ['起', '起。'],
  },
  {
    id: 'hit-learn-char-qiu',
    src: hitLearnCharQiu,
    texts: ['球', '球。'],
  },
  {
    id: 'hit-learn-sentence',
    src: hitLearnSentence,
    texts: ['记住这句话：我们一起打球。'],
  },
  {
    id: 'hit-learn-final',
    src: hitLearnFinal,
    texts: ['球。我们一起打球！拼好啦！'],
  },
  {
    id: 'hit-practice-listen',
    src: hitPracticeListen,
    texts: ['听一听：打球的“打”字。请把它找出来。'],
  },
  {
    id: 'hit-practice-picture',
    src: hitPracticePicture,
    texts: ['这是拍皮球玩游戏的样子。请找出打球的“打”字。'],
  },
  {
    id: 'hit-practice-shape',
    src: hitPracticeShape,
    texts: ['看字形：左边是提手旁，右边是“丁”。哪个是打球的“打”字？'],
  },
  {
    id: 'hit-write-speech',
    src: hitWriteSpeech,
    texts: ['记住打球的“打”：左边是提手旁，横、竖钩、提，右边是丁。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'hit-write-done',
    src: hitWriteDone,
    texts: ['「打」写出来了'],
  },
  {
    id: 'hit-speak-char',
    src: hitSpeakChar,
    texts: ['请说 打。', '请说 打'],
  },
  {
    id: 'hit-speak-word',
    src: hitSpeakWord,
    texts: ['请说 打球。', '请说 打球'],
  },
  {
    id: 'hit-speak-sentence',
    src: hitSpeakSentence,
    texts: ['请说 我们一起打球。', '请说 我们一起打球'],
  },
  {
    id: 'hit-speak-target-sentence',
    src: hitSpeakTargetSentence,
    texts: ['我们一起打球。', '我们一起打球'],
  },
  {
    id: 'hit-result',
    src: hitResult,
    texts: ['太棒了！你已经认识了打球的“打”字，还会读打球啦！'],
  },
]

export default voiceClips
