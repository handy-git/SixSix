import type { VoiceClip } from '@/audio/voice/types'

import sitChar from './sit-char.mp3'
import sitCorrect from './sit-correct.mp3'
import sitLearnCharLe from './sit-learn-char-le.mp3'
import sitLearnCharMao from './sit-learn-char-mao.mp3'
import sitLearnCharXia from './sit-learn-char-xia.mp3'
import sitLearnCharXiao from './sit-learn-char-xiao.mp3'
import sitLearnFinal from './sit-learn-final.mp3'
import sitLearnIntro from './sit-learn-intro.mp3'
import sitLearnSentence from './sit-learn-sentence.mp3'
import sitPlayDone from './sit-play-done.mp3'
import sitPlaySpeech from './sit-play-speech.mp3'
import sitPracticeListen from './sit-practice-listen.mp3'
import sitPracticePicture from './sit-practice-picture.mp3'
import sitPracticeShape from './sit-practice-shape.mp3'
import sitResult from './sit-result.mp3'
import sitSpeakChar from './sit-speak-char.mp3'
import sitSpeakSentence from './sit-speak-sentence.mp3'
import sitSpeakTargetSentence from './sit-speak-target-sentence.mp3'
import sitSpeakWord from './sit-speak-word.mp3'
import sitWordZuoxia from './sit-word-zuoxia.mp3'
import sitWriteDone from './sit-write-done.mp3'
import sitWriteSpeech from './sit-write-speech.mp3'

/** 「坐」字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'sit-char',
    src: sitChar,
    texts: ['坐', '坐。'],
  },
  {
    id: 'sit-correct',
    src: sitCorrect,
    texts: ['答对了，这是「坐」字。'],
  },
  {
    id: 'sit-word-zuoxia',
    src: sitWordZuoxia,
    texts: ['坐下'],
  },
  {
    id: 'sit-play-speech',
    src: sitPlaySpeech,
    texts: ['小凳子摆好啦！点一点旁边的小动物，让它坐到凳子上，跟着读一遍“坐”。'],
  },
  {
    id: 'sit-play-done',
    src: sitPlayDone,
    texts: ['小动物都坐下啦！这就是坐下的“坐”。'],
  },
  {
    id: 'sit-learn-intro',
    src: sitLearnIntro,
    texts: ['看一遍「坐」怎么写。坐，坐下的坐。上面两个小人，下面是土。'],
  },
  {
    id: 'sit-learn-char-xiao',
    src: sitLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'sit-learn-char-mao',
    src: sitLearnCharMao,
    texts: ['猫', '猫。'],
  },
  {
    id: 'sit-learn-char-xia',
    src: sitLearnCharXia,
    texts: ['下', '下。'],
  },
  {
    id: 'sit-learn-char-le',
    src: sitLearnCharLe,
    texts: ['了', '了。'],
  },
  {
    id: 'sit-learn-sentence',
    src: sitLearnSentence,
    texts: ['记住这句话：小猫坐下了。'],
  },
  {
    id: 'sit-learn-final',
    src: sitLearnFinal,
    texts: ['了。小猫坐下了！拼好啦！'],
  },
  {
    id: 'sit-practice-listen',
    src: sitPracticeListen,
    texts: ['听一听：坐下的“坐”字。请把它找出来。'],
  },
  {
    id: 'sit-practice-picture',
    src: sitPracticePicture,
    texts: ['这是坐在小凳子上的小动物。请找出坐下的“坐”字。'],
  },
  {
    id: 'sit-practice-shape',
    src: sitPracticeShape,
    texts: ['看字形：上面是两个小人，下面是土。哪个是坐下的“坐”字？'],
  },
  {
    id: 'sit-write-speech',
    src: sitWriteSpeech,
    texts: ['记住坐下的“坐”：上面两个小人，下面是土。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'sit-write-done',
    src: sitWriteDone,
    texts: ['「坐」写出来了'],
  },
  {
    id: 'sit-speak-char',
    src: sitSpeakChar,
    texts: ['请说 坐。', '请说 坐'],
  },
  {
    id: 'sit-speak-word',
    src: sitSpeakWord,
    texts: ['请说 坐下。', '请说 坐下'],
  },
  {
    id: 'sit-speak-sentence',
    src: sitSpeakSentence,
    texts: ['请说 小猫坐下了。', '请说 小猫坐下了'],
  },
  {
    id: 'sit-speak-target-sentence',
    src: sitSpeakTargetSentence,
    texts: ['小猫坐下了。', '小猫坐下了'],
  },
  {
    id: 'sit-result',
    src: sitResult,
    texts: ['太棒了！你已经认识了坐下的“坐”字，还会说坐下啦！'],
  },
]

export default voiceClips
