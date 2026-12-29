import type { VoiceClip } from '@/audio/voice/types'

import sheepChar from './sheep-char.mp3'
import sheepCorrect from './sheep-correct.mp3'
import sheepLearnCharAi from './sheep-learn-char-ai.mp3'
import sheepLearnCharCao from './sheep-learn-char-cao.mp3'
import sheepLearnCharChi from './sheep-learn-char-chi.mp3'
import sheepLearnCharQing from './sheep-learn-char-qing.mp3'
import sheepLearnCharXiao from './sheep-learn-char-xiao.mp3'
import sheepLearnFinal from './sheep-learn-final.mp3'
import sheepLearnIntro from './sheep-learn-intro.mp3'
import sheepLearnSentence from './sheep-learn-sentence.mp3'
import sheepPlayDone from './sheep-play-done.mp3'
import sheepPlaySpeech from './sheep-play-speech.mp3'
import sheepPracticeListen from './sheep-practice-listen.mp3'
import sheepPracticePicture from './sheep-practice-picture.mp3'
import sheepPracticeShape from './sheep-practice-shape.mp3'
import sheepResult from './sheep-result.mp3'
import sheepSpeakChar from './sheep-speak-char.mp3'
import sheepSpeakSentence from './sheep-speak-sentence.mp3'
import sheepSpeakTargetSentence from './sheep-speak-target-sentence.mp3'
import sheepSpeakWord from './sheep-speak-word.mp3'
import sheepWordXiaoyang from './sheep-word-xiaoyang.mp3'
import sheepWriteDone from './sheep-write-done.mp3'
import sheepWriteSpeech from './sheep-write-speech.mp3'

/** 羊字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'sheep-char',
    src: sheepChar,
    texts: ['羊', '羊。'],
  },
  {
    id: 'sheep-correct',
    src: sheepCorrect,
    texts: ['答对了，这是「羊」字。'],
  },
  {
    id: 'sheep-word-xiaoyang',
    src: sheepWordXiaoyang,
    texts: ['小羊'],
  },
  {
    id: 'sheep-play-speech',
    src: sheepPlaySpeech,
    texts: ['小羊的毛长长啦！点一点背上的毛团，把羊毛剪下来，跟着读一遍“羊”。'],
  },
  {
    id: 'sheep-play-done',
    src: sheepPlayDone,
    texts: ['三团羊毛都剪下来啦！这就是绵羊的“羊”。'],
  },
  {
    id: 'sheep-learn-intro',
    src: sheepLearnIntro,
    texts: ['看一遍「羊」怎么写。羊，小羊的羊。上面两点一撇，下面三横一竖，像小羊的角和身子。'],
  },
  {
    id: 'sheep-learn-char-xiao',
    src: sheepLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'sheep-learn-char-ai',
    src: sheepLearnCharAi,
    texts: ['爱', '爱。'],
  },
  {
    id: 'sheep-learn-char-chi',
    src: sheepLearnCharChi,
    texts: ['吃', '吃。'],
  },
  {
    id: 'sheep-learn-char-qing',
    src: sheepLearnCharQing,
    texts: ['青', '青。'],
  },
  {
    id: 'sheep-learn-char-cao',
    src: sheepLearnCharCao,
    texts: ['草', '草。'],
  },
  {
    id: 'sheep-learn-sentence',
    src: sheepLearnSentence,
    texts: ['记住这句话：小羊爱吃青草。'],
  },
  {
    id: 'sheep-learn-final',
    src: sheepLearnFinal,
    texts: ['草。小羊爱吃青草！拼好啦！'],
  },
  {
    id: 'sheep-practice-listen',
    src: sheepPracticeListen,
    texts: ['听一听：小羊的“羊”字。请把它找出来。'],
  },
  {
    id: 'sheep-practice-picture',
    src: sheepPracticePicture,
    texts: ['这是毛茸茸的小羊。请找出“羊”字。'],
  },
  {
    id: 'sheep-practice-shape',
    src: sheepPracticeShape,
    texts: ['看字形：上面两点一撇，下面三横一竖。哪个是“羊”字？'],
  },
  {
    id: 'sheep-write-speech',
    src: sheepWriteSpeech,
    texts: ['记住小羊的“羊”：先写点和撇，再写三横，最后中间一竖。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'sheep-write-done',
    src: sheepWriteDone,
    texts: ['「羊」写出来了'],
  },
  {
    id: 'sheep-speak-char',
    src: sheepSpeakChar,
    texts: ['请说 羊。', '请说 羊'],
  },
  {
    id: 'sheep-speak-word',
    src: sheepSpeakWord,
    texts: ['请说 小羊。', '请说 小羊'],
  },
  {
    id: 'sheep-speak-sentence',
    src: sheepSpeakSentence,
    texts: ['请说 小羊爱吃青草。', '请说 小羊爱吃青草'],
  },
  {
    id: 'sheep-speak-target-sentence',
    src: sheepSpeakTargetSentence,
    texts: ['小羊爱吃青草。', '小羊爱吃青草'],
  },
  {
    id: 'sheep-result',
    src: sheepResult,
    texts: ['太棒了！你已经认识了小羊的“羊”字，还会读小羊啦！'],
  },
]

export default voiceClips
