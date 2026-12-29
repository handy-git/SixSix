import type { VoiceClip } from '@/audio/voice/types'

import fewChar from './few-char.mp3'
import fewCorrect from './few-correct.mp3'
import fewLearnCharGuo from './few-learn-char-guo.mp3'
import fewLearnCharZi from './few-learn-char-zi.mp3'
import fewLearnCharLe from './few-learn-char-le.mp3'
import fewLearnCharYi from './few-learn-char-yi.mp3'
import fewLearnCharKe from './few-learn-char-ke.mp3'
import fewLearnFinal from './few-learn-final.mp3'
import fewLearnIntro from './few-learn-intro.mp3'
import fewLearnSentence from './few-learn-sentence.mp3'
import fewPlayDone from './few-play-done.mp3'
import fewPlaySpeech from './few-play-speech.mp3'
import fewPracticeListen from './few-practice-listen.mp3'
import fewPracticePicture from './few-practice-picture.mp3'
import fewPracticeShape from './few-practice-shape.mp3'
import fewResult from './few-result.mp3'
import fewSpeakChar from './few-speak-char.mp3'
import fewSpeakSentence from './few-speak-sentence.mp3'
import fewSpeakTargetSentence from './few-speak-target-sentence.mp3'
import fewSpeakWord from './few-speak-word.mp3'
import fewWordShao from './few-word-shao.mp3'
import fewWriteDone from './few-write-done.mp3'
import fewWriteSpeech from './few-write-speech.mp3'

/** 小红浆果主题「少」字包的全部预生成语音（少读 shǎo，第三声） */
const voiceClips: VoiceClip[] = [
  {
    id: 'few-char',
    src: fewChar,
    texts: ['少', '少。'],
  },
  {
    id: 'few-correct',
    src: fewCorrect,
    texts: ['答对了，这是「少」字。'],
  },
  {
    id: 'few-word-shao',
    src: fewWordShao,
    texts: ['多少'],
  },
  {
    id: 'few-play-speech',
    src: fewPlaySpeech,
    texts: ['小碗里装着几颗小红浆果。点一下拿走一颗，果子就变少啦！'],
  },
  {
    id: 'few-play-done',
    src: fewPlayDone,
    texts: ['果子越来越少啦！这就是多少的“少”。'],
  },
  {
    id: 'few-learn-intro',
    src: fewLearnIntro,
    texts: ['看一遍「少」怎么写。少，多少的少。先写中间一竖，再写左边一撇，接着右边一点，最后长撇撇下来。'],
  },
  {
    id: 'few-learn-char-guo',
    src: fewLearnCharGuo,
    texts: ['果', '果。'],
  },
  {
    id: 'few-learn-char-zi',
    src: fewLearnCharZi,
    texts: ['子', '子。'],
  },
  {
    id: 'few-learn-char-le',
    src: fewLearnCharLe,
    texts: ['了', '了。'],
  },
  {
    id: 'few-learn-char-yi',
    src: fewLearnCharYi,
    texts: ['一', '一。'],
  },
  {
    id: 'few-learn-char-ke',
    src: fewLearnCharKe,
    texts: ['颗', '颗。'],
  },
  {
    id: 'few-learn-sentence',
    src: fewLearnSentence,
    texts: ['记住这句话：果子少了一颗。'],
  },
  {
    id: 'few-learn-final',
    src: fewLearnFinal,
    texts: ['颗。果子少了一颗！拼好啦！'],
  },
  {
    id: 'few-practice-listen',
    src: fewPracticeListen,
    texts: ['听，小碗里的果子变少啦。请找出「少」字。'],
  },
  {
    id: 'few-practice-picture',
    src: fewPracticePicture,
    texts: ['盘子里只剩下两颗小浆果。请找出「少」字。'],
  },
  {
    id: 'few-practice-shape',
    src: fewPracticeShape,
    texts: ['看字形：中间一竖，左边一撇，右边一点，长撇落下。哪个是「少」字？'],
  },
  {
    id: 'few-write-speech',
    src: fewWriteSpeech,
    texts: ['记住多少的“少”：先写中间一竖，再写左边一撇，接着右边一点，最后长撇撇下来。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'few-write-done',
    src: fewWriteDone,
    texts: ['「少」写出来了'],
  },
  {
    id: 'few-speak-char',
    src: fewSpeakChar,
    texts: ['请说 少。', '请说 少'],
  },
  {
    id: 'few-speak-word',
    src: fewSpeakWord,
    texts: ['请说 多少。', '请说 多少'],
  },
  {
    id: 'few-speak-sentence',
    src: fewSpeakSentence,
    texts: ['请说 果子很少。', '请说 果子很少'],
  },
  {
    id: 'few-speak-target-sentence',
    src: fewSpeakTargetSentence,
    texts: ['果子很少。', '果子很少'],
  },
  {
    id: 'few-result',
    src: fewResult,
    texts: ['太棒了！你已经认识多少的“少”字，还会读多少啦！'],
  },
]

export default voiceClips
