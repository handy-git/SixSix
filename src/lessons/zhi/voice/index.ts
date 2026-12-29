import type { VoiceClip } from '@/audio/voice/types'

import zhiChar from './zhi-char.mp3'
import zhiCorrect from './zhi-correct.mp3'
import zhiLearnCharChang from './zhi-learn-char-chang.mp3'
import zhiLearnCharGe from './zhi-learn-char-ge.mp3'
import zhiLearnCharNiao from './zhi-learn-char-niao.mp3'
import zhiLearnCharXiao from './zhi-learn-char-xiao.mp3'
import zhiLearnCharYi from './zhi-learn-char-yi.mp3'
import zhiLearnFinal from './zhi-learn-final.mp3'
import zhiLearnIntro from './zhi-learn-intro.mp3'
import zhiLearnSentence from './zhi-learn-sentence.mp3'
import zhiPlayDone from './zhi-play-done.mp3'
import zhiPlaySpeech from './zhi-play-speech.mp3'
import zhiPracticeListen from './zhi-practice-listen.mp3'
import zhiPracticePicture from './zhi-practice-picture.mp3'
import zhiPracticeShape from './zhi-practice-shape.mp3'
import zhiResult from './zhi-result.mp3'
import zhiSpeakChar from './zhi-speak-char.mp3'
import zhiSpeakSentence from './zhi-speak-sentence.mp3'
import zhiSpeakTargetSentence from './zhi-speak-target-sentence.mp3'
import zhiSpeakWord from './zhi-speak-word.mp3'
import zhiWordYizhi from './zhi-word-yizhi.mp3'
import zhiWriteDone from './zhi-write-done.mp3'
import zhiWriteSpeech from './zhi-write-speech.mp3'

/** 只字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'zhi-char',
    src: zhiChar,
    texts: ['只', '只。'],
  },
  {
    id: 'zhi-correct',
    src: zhiCorrect,
    texts: ['答对了，这是「只」字。'],
  },
  {
    id: 'zhi-word-yizhi',
    src: zhiWordYizhi,
    texts: ['一只'],
  },
  {
    id: 'zhi-play-speech',
    src: zhiPlaySpeech,
    texts: ['小鸟们在树枝上睡觉啦！点一点，一只只叫醒它们，跟着读一遍一只的“只”。'],
  },
  {
    id: 'zhi-play-done',
    src: zhiPlayDone,
    texts: ['三只小鸟都醒啦！这就是一只小鸟的“只”。'],
  },
  {
    id: 'zhi-learn-intro',
    src: zhiLearnIntro,
    texts: ['看一遍「只」怎么写。只，一只小鸟的只。上面是口，下面是撇和点。'],
  },
  {
    id: 'zhi-learn-char-yi',
    src: zhiLearnCharYi,
    texts: ['一', '一。'],
  },
  {
    id: 'zhi-learn-char-xiao',
    src: zhiLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'zhi-learn-char-niao',
    src: zhiLearnCharNiao,
    texts: ['鸟', '鸟。'],
  },
  {
    id: 'zhi-learn-char-chang',
    src: zhiLearnCharChang,
    texts: ['唱', '唱。'],
  },
  {
    id: 'zhi-learn-char-ge',
    src: zhiLearnCharGe,
    texts: ['歌', '歌。'],
  },
  {
    id: 'zhi-learn-sentence',
    src: zhiLearnSentence,
    texts: ['记住这句话：一只小鸟唱歌。'],
  },
  {
    id: 'zhi-learn-final',
    src: zhiLearnFinal,
    texts: ['歌。一只小鸟唱歌！拼好啦！'],
  },
  {
    id: 'zhi-practice-listen',
    src: zhiPracticeListen,
    texts: ['听一听：一只小鸟的“只”字。请把它找出来。'],
  },
  {
    id: 'zhi-practice-picture',
    src: zhiPracticePicture,
    texts: ['一只小鸟站在枝头唱歌。请找出“只”字。'],
  },
  {
    id: 'zhi-practice-shape',
    src: zhiPracticeShape,
    texts: ['看字形：上面是“口”，下面是“八”。哪个是“只”字？'],
  },
  {
    id: 'zhi-write-speech',
    src: zhiWriteSpeech,
    texts: ['记住一只小鸟的“只”：上面是口，下面撇、点。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'zhi-write-done',
    src: zhiWriteDone,
    texts: ['「只」写出来了'],
  },
  {
    id: 'zhi-speak-char',
    src: zhiSpeakChar,
    texts: ['请说 只。', '请说 只'],
  },
  {
    id: 'zhi-speak-word',
    src: zhiSpeakWord,
    texts: ['请说 一只。', '请说 一只'],
  },
  {
    id: 'zhi-speak-sentence',
    src: zhiSpeakSentence,
    texts: ['请说 一只小鸟唱歌。', '请说 一只小鸟唱歌'],
  },
  {
    id: 'zhi-speak-target-sentence',
    src: zhiSpeakTargetSentence,
    texts: ['一只小鸟唱歌。', '一只小鸟唱歌'],
  },
  {
    id: 'zhi-result',
    src: zhiResult,
    texts: ['太棒了！你已经认识了一只小鸟的“只”字，还会说一只啦！'],
  },
]

export default voiceClips
