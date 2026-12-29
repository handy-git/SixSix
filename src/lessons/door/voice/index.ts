import type { VoiceClip } from '@/audio/voice/types'

import doorChar from './door-char.mp3'
import doorCorrect from './door-correct.mp3'
import doorLearnCharDa from './door-learn-char-da.mp3'
import doorLearnCharKai from './door-learn-char-kai.mp3'
import doorLearnCharMu from './door-learn-char-mu.mp3'
import doorLearnCharXiao from './door-learn-char-xiao.mp3'
import doorLearnFinal from './door-learn-final.mp3'
import doorLearnIntro from './door-learn-intro.mp3'
import doorLearnSentence from './door-learn-sentence.mp3'
import doorPlayDone from './door-play-done.mp3'
import doorPlaySpeech from './door-play-speech.mp3'
import doorPracticeListen from './door-practice-listen.mp3'
import doorPracticePicture from './door-practice-picture.mp3'
import doorPracticeShape from './door-practice-shape.mp3'
import doorResult from './door-result.mp3'
import doorSpeakChar from './door-speak-char.mp3'
import doorSpeakSentence from './door-speak-sentence.mp3'
import doorSpeakTargetSentence from './door-speak-target-sentence.mp3'
import doorSpeakWord from './door-speak-word.mp3'
import doorWordDamen from './door-word-damen.mp3'
import doorWriteDone from './door-write-done.mp3'
import doorWriteSpeech from './door-write-speech.mp3'

/** 敲敲门找朋友字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'door-char',
    src: doorChar,
    texts: ['门', '门。'],
  },
  {
    id: 'door-correct',
    src: doorCorrect,
    texts: ['答对了，这是「门」字。'],
  },
  {
    id: 'door-word-damen',
    src: doorWordDamen,
    texts: ['大门'],
  },
  {
    id: 'door-play-speech',
    src: doorPlaySpeech,
    texts: ['小木门关着，好朋友在门后面等你。敲一敲小门，把它打开吧！'],
  },
  {
    id: 'door-play-done',
    src: doorPlayDone,
    texts: ['门打开啦！欢迎好朋友，这就是大门的门。'],
  },
  {
    id: 'door-learn-intro',
    src: doorLearnIntro,
    texts: ['看一遍「门」怎么写。门，大门的门。先写点，再写竖，最后横折钩，就是一扇小木门。'],
  },
  {
    id: 'door-learn-char-da',
    src: doorLearnCharDa,
    texts: ['打', '打。'],
  },
  {
    id: 'door-learn-char-kai',
    src: doorLearnCharKai,
    texts: ['开', '开。'],
  },
  {
    id: 'door-learn-char-xiao',
    src: doorLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'door-learn-char-mu',
    src: doorLearnCharMu,
    texts: ['木', '木。'],
  },
  {
    id: 'door-learn-sentence',
    src: doorLearnSentence,
    texts: ['记住这句话：打开小木门。'],
  },
  {
    id: 'door-learn-final',
    src: doorLearnFinal,
    texts: ['门。打开小木门！拼好啦！'],
  },
  {
    id: 'door-practice-listen',
    src: doorPracticeListen,
    texts: ['听一听：大门的“门”字。请把它找出来。'],
  },
  {
    id: 'door-practice-picture',
    src: doorPracticePicture,
    texts: ['这是一扇小木门。请找出大门的“门”字。'],
  },
  {
    id: 'door-practice-shape',
    src: doorPracticeShape,
    texts: ['看字形：上面一点，左边一竖，右边横折钩。哪个是大门的“门”字？'],
  },
  {
    id: 'door-write-speech',
    src: doorWriteSpeech,
    texts: ['记住大门的“门”：先写一点，再写左边一竖，最后横折钩。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'door-write-done',
    src: doorWriteDone,
    texts: ['「门」写出来了'],
  },
  {
    id: 'door-speak-char',
    src: doorSpeakChar,
    texts: ['请说 门。', '请说 门'],
  },
  {
    id: 'door-speak-word',
    src: doorSpeakWord,
    texts: ['请说 大门。', '请说 大门'],
  },
  {
    id: 'door-speak-sentence',
    src: doorSpeakSentence,
    texts: ['请说 打开小木门。', '请说 打开小木门'],
  },
  {
    id: 'door-speak-target-sentence',
    src: doorSpeakTargetSentence,
    texts: ['打开小木门。', '打开小木门'],
  },
  {
    id: 'door-result',
    src: doorResult,
    texts: ['太棒了！你已经认识了大门的“门”字，还会读大门啦！'],
  },
]

export default voiceClips
