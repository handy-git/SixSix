import type { VoiceClip } from '@/audio/voice/types'

import riceChar from './rice-char.mp3'
import riceCorrect from './rice-correct.mp3'
import riceWordDami from './rice-word-dami.mp3'
import riceLearnCharAi from './rice-learn-char-ai.mp3'
import riceLearnCharBai from './rice-learn-char-bai.mp3'
import riceLearnCharChi from './rice-learn-char-chi.mp3'
import riceLearnCharFan from './rice-learn-char-fan.mp3'
import riceLearnCharWo from './rice-learn-char-wo.mp3'
import riceLearnFinal from './rice-learn-final.mp3'
import riceLearnIntro from './rice-learn-intro.mp3'
import riceLearnSentence from './rice-learn-sentence.mp3'
import ricePlayDone from './rice-play-done.mp3'
import ricePlaySpeech from './rice-play-speech.mp3'
import ricePracticeListen from './rice-practice-listen.mp3'
import ricePracticePicture from './rice-practice-picture.mp3'
import ricePracticeShape from './rice-practice-shape.mp3'
import riceResult from './rice-result.mp3'
import riceSpeakChar from './rice-speak-char.mp3'
import riceSpeakSentence from './rice-speak-sentence.mp3'
import riceSpeakTargetSentence from './rice-speak-target-sentence.mp3'
import riceSpeakWord from './rice-speak-word.mp3'
import riceWriteDone from './rice-write-done.mp3'
import riceWriteSpeech from './rice-write-speech.mp3'

/** 大米字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'rice-char',
    src: riceChar,
    texts: ['米', '米。'],
  },
  {
    id: 'rice-correct',
    src: riceCorrect,
    texts: ['答对了，这是「米」字。'],
  },
  {
    id: 'rice-word-dami',
    src: riceWordDami,
    texts: ['大米'],
  },
  {
    id: 'rice-play-speech',
    src: ricePlaySpeech,
    texts: ['小鸡肚子饿啦！点一点地上的米粒，喂给小鸡啄一啄，跟着读一遍大米的「米」。'],
  },
  {
    id: 'rice-play-done',
    src: ricePlayDone,
    texts: ['三粒米都啄光啦！它们都是大米的「米」。'],
  },
  {
    id: 'rice-learn-intro',
    src: riceLearnIntro,
    texts: ['看一遍「米」怎么写。米，大米的米。上面一点一撇，中间一横一竖，下面再一撇一捺。'],
  },
  {
    id: 'rice-learn-char-wo',
    src: riceLearnCharWo,
    texts: ['我', '我。'],
  },
  {
    id: 'rice-learn-char-ai',
    src: riceLearnCharAi,
    texts: ['爱', '爱。'],
  },
  {
    id: 'rice-learn-char-chi',
    src: riceLearnCharChi,
    texts: ['吃', '吃。'],
  },
  {
    id: 'rice-learn-char-bai',
    src: riceLearnCharBai,
    texts: ['白', '白。'],
  },
  {
    id: 'rice-learn-char-fan',
    src: riceLearnCharFan,
    texts: ['饭', '饭。'],
  },
  {
    id: 'rice-learn-sentence',
    src: riceLearnSentence,
    texts: ['记住这句话：我爱吃白米饭。'],
  },
  {
    id: 'rice-learn-final',
    src: riceLearnFinal,
    texts: ['饭。白米饭香喷喷！拼好啦！'],
  },
  {
    id: 'rice-practice-listen',
    src: ricePracticeListen,
    texts: ['听一听：大米的“米”字。请把它找出来。'],
  },
  {
    id: 'rice-practice-picture',
    src: ricePracticePicture,
    texts: ['这是白米饭。请找出大米的“米”字。'],
  },
  {
    id: 'rice-practice-shape',
    src: ricePracticeShape,
    texts: ['看字形：上面是“丷”，中间是“十”，下面是“八”。哪个是大米的“米”字？'],
  },
  {
    id: 'rice-write-speech',
    src: riceWriteSpeech,
    texts: ['记住大米的“米”：先写点和撇，再写横和竖，最后写撇和捺。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'rice-write-done',
    src: riceWriteDone,
    texts: ['「米」写出来了'],
  },
  {
    id: 'rice-speak-char',
    src: riceSpeakChar,
    texts: ['请说 米。', '请说 米'],
  },
  {
    id: 'rice-speak-word',
    src: riceSpeakWord,
    texts: ['请说 大米。', '请说 大米'],
  },
  {
    id: 'rice-speak-sentence',
    src: riceSpeakSentence,
    texts: ['请说 白米饭香喷喷。', '请说 白米饭香喷喷'],
  },
  {
    id: 'rice-speak-target-sentence',
    src: riceSpeakTargetSentence,
    texts: ['白米饭香喷喷。', '白米饭香喷喷'],
  },
  {
    id: 'rice-result',
    src: riceResult,
    texts: ['太棒了！你已经认识了大米的“米”字，还会读大米啦！'],
  },
]

export default voiceClips
