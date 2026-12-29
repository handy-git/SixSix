import type { VoiceClip } from '@/audio/voice/types'

import sixChar from './six-char.mp3'
import sixCorrect from './six-correct.mp3'
import sixLearnCharFeng from './six-learn-char-feng.mp3'
import sixLearnCharMi from './six-learn-char-mi.mp3'
import sixLearnCharXiao from './six-learn-char-xiao.mp3'
import sixLearnCharZhi from './six-learn-char-zhi.mp3'
import sixLearnFinal from './six-learn-final.mp3'
import sixLearnIntro from './six-learn-intro.mp3'
import sixLearnSentence from './six-learn-sentence.mp3'
import sixPlayDone from './six-play-done.mp3'
import sixPlaySpeech from './six-play-speech.mp3'
import sixPracticeListen from './six-practice-listen.mp3'
import sixPracticePicture from './six-practice-picture.mp3'
import sixPracticeShape from './six-practice-shape.mp3'
import sixResult from './six-result.mp3'
import sixSpeakChar from './six-speak-char.mp3'
import sixSpeakSentence from './six-speak-sentence.mp3'
import sixSpeakTargetSentence from './six-speak-target-sentence.mp3'
import sixSpeakWord from './six-speak-word.mp3'
import sixWordLiuge from './six-word-liuge.mp3'
import sixWriteDone from './six-write-done.mp3'
import sixWriteSpeech from './six-write-speech.mp3'

/** 六字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'six-char',
    src: sixChar,
    texts: ['六', '六。'],
  },
  {
    id: 'six-play-speech',
    src: sixPlaySpeech,
    texts: ['夜晚的草丛里藏着三只小萤火虫。点一点它们，把它们都点亮吧！'],
  },
  {
    id: 'six-play-done',
    src: sixPlayDone,
    texts: ['萤火虫都亮啦！这就是数字六的“六”。'],
  },
  {
    id: 'six-learn-intro',
    src: sixLearnIntro,
    texts: ['看一遍「六」怎么写。六，六个的六。先写上面一点，再写一横，然后左边一撇，最后右边一点，就像小房子的屋顶和两条小短腿。'],
  },
  {
    id: 'six-learn-char-zhi',
    src: sixLearnCharZhi,
    texts: ['只', '只。'],
  },
  {
    id: 'six-learn-char-xiao',
    src: sixLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'six-learn-char-mi',
    src: sixLearnCharMi,
    texts: ['蜜', '蜜。'],
  },
  {
    id: 'six-learn-char-feng',
    src: sixLearnCharFeng,
    texts: ['蜂', '蜂。'],
  },
  {
    id: 'six-learn-sentence',
    src: sixLearnSentence,
    texts: ['记住这句话：六只小蜜蜂。'],
  },
  {
    id: 'six-learn-final',
    src: sixLearnFinal,
    texts: ['蜂。六只小蜜蜂！拼好啦！'],
  },
  {
    id: 'six-practice-listen',
    src: sixPracticeListen,
    texts: ['听一听：六个的“六”字。请把它找出来。'],
  },
  {
    id: 'six-practice-picture',
    src: sixPracticePicture,
    texts: ['这是六只小蜜蜂。请找出“六”字。'],
  },
  {
    id: 'six-practice-shape',
    src: sixPracticeShape,
    texts: ['看字形：上面一点一横，撇和点分开站。哪个是“六”字？'],
  },
  {
    id: 'six-correct',
    src: sixCorrect,
    texts: ['答对了，这是「六」字。'],
  },
  {
    id: 'six-write-speech',
    src: sixWriteSpeech,
    texts: ['记住数字的“六”：先写上面一点，再写一横，然后左边一撇，最后右边一点。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'six-write-done',
    src: sixWriteDone,
    texts: ['「六」写出来了'],
  },
  {
    id: 'six-speak-char',
    src: sixSpeakChar,
    texts: ['请说 六。', '请说 六'],
  },
  {
    id: 'six-speak-word',
    src: sixSpeakWord,
    texts: ['请说 六个。', '请说 六个'],
  },
  {
    id: 'six-word-liuge',
    src: sixWordLiuge,
    texts: ['六个'],
  },
  {
    id: 'six-speak-sentence',
    src: sixSpeakSentence,
    texts: ['请说 六只小蜜蜂。', '请说 六只小蜜蜂'],
  },
  {
    id: 'six-speak-target-sentence',
    src: sixSpeakTargetSentence,
    texts: ['六只小蜜蜂。', '六只小蜜蜂'],
  },
  {
    id: 'six-result',
    src: sixResult,
    texts: ['太棒了！你已经认识数字的“六”字，还会读六个啦！'],
  },
]

export default voiceClips
