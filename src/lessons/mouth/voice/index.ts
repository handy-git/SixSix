import type { VoiceClip } from '@/audio/voice/types'

import mouthChar from './mouth-char.mp3'
import mouthCorrect from './mouth-correct.mp3'
import mouthLearnCharHa from './mouth-learn-char-ha.mp3'
import mouthLearnCharKai from './mouth-learn-char-kai.mp3'
import mouthLearnCharXiao from './mouth-learn-char-xiao.mp3'
import mouthLearnCharZhang from './mouth-learn-char-zhang.mp3'
import mouthLearnFinal from './mouth-learn-final.mp3'
import mouthLearnIntro from './mouth-learn-intro.mp3'
import mouthLearnSentence from './mouth-learn-sentence.mp3'
import mouthPlayDone from './mouth-play-done.mp3'
import mouthPlaySpeech from './mouth-play-speech.mp3'
import mouthPracticeListen from './mouth-practice-listen.mp3'
import mouthPracticePicture from './mouth-practice-picture.mp3'
import mouthPracticeShape from './mouth-practice-shape.mp3'
import mouthResult from './mouth-result.mp3'
import mouthSpeakChar from './mouth-speak-char.mp3'
import mouthSpeakSentence from './mouth-speak-sentence.mp3'
import mouthSpeakTargetSentence from './mouth-speak-target-sentence.mp3'
import mouthSpeakWord from './mouth-speak-word.mp3'
import mouthWordMenkou from './mouth-word-menkou.mp3'
import mouthWriteDone from './mouth-write-done.mp3'
import mouthWriteSpeech from './mouth-write-speech.mp3'

/** 喂小河马吃果子字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'mouth-char',
    src: mouthChar,
    texts: ['口', '口。'],
  },
  {
    id: 'mouth-correct',
    src: mouthCorrect,
    texts: ['答对了，这是「口」字。'],
  },
  {
    id: 'mouth-word-menkou',
    src: mouthWordMenkou,
    texts: ['门口'],
  },
  {
    id: 'mouth-play-speech',
    src: mouthPlaySpeech,
    texts: ['小河马张着大嘴巴，肚子饿啦。把果子喂到它的嘴里，让它吃个饱吧！'],
  },
  {
    id: 'mouth-play-done',
    src: mouthPlayDone,
    texts: ['小河马吃饱啦，笑哈哈！这就是嘴巴的口。'],
  },
  {
    id: 'mouth-learn-intro',
    src: mouthLearnIntro,
    texts: ['看一遍「口」怎么写。口，嘴巴的口。像一个方方的小嘴巴，先写左边一竖，再横折，最后一横封口。'],
  },
  {
    id: 'mouth-learn-char-zhang',
    src: mouthLearnCharZhang,
    texts: ['张', '张。'],
  },
  {
    id: 'mouth-learn-char-kai',
    src: mouthLearnCharKai,
    texts: ['开', '开。'],
  },
  {
    id: 'mouth-learn-char-xiao',
    src: mouthLearnCharXiao,
    texts: ['笑', '笑。'],
  },
  {
    id: 'mouth-learn-char-ha',
    src: mouthLearnCharHa,
    texts: ['哈', '哈。'],
  },
  {
    id: 'mouth-learn-sentence',
    src: mouthLearnSentence,
    texts: ['记住这句话：张开口笑哈哈。'],
  },
  {
    id: 'mouth-learn-final',
    src: mouthLearnFinal,
    texts: ['哈。张开口笑哈哈！拼好啦！'],
  },
  {
    id: 'mouth-practice-listen',
    src: mouthPracticeListen,
    texts: ['听，吃东西的小声音。请找出「口」字。'],
  },
  {
    id: 'mouth-practice-picture',
    src: mouthPracticePicture,
    texts: ['小河马张开大嘴巴，要吃果子啦。请找出「口」字。'],
  },
  {
    id: 'mouth-practice-shape',
    src: mouthPracticeShape,
    texts: ['看字形：方方一个小方框，最后一横封口。哪个是「口」字？'],
  },
  {
    id: 'mouth-write-speech',
    src: mouthWriteSpeech,
    texts: ['记住嘴巴的“口”：先写左边一竖，再横折，最后一横封口。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'mouth-write-done',
    src: mouthWriteDone,
    texts: ['「口」写出来了'],
  },
  {
    id: 'mouth-speak-char',
    src: mouthSpeakChar,
    texts: ['请说 口。', '请说 口'],
  },
  {
    id: 'mouth-speak-word',
    src: mouthSpeakWord,
    texts: ['请说 门口。', '请说 门口'],
  },
  {
    id: 'mouth-speak-sentence',
    src: mouthSpeakSentence,
    texts: ['请说 张开口笑哈哈。', '请说 张开口笑哈哈'],
  },
  {
    id: 'mouth-speak-target-sentence',
    src: mouthSpeakTargetSentence,
    texts: ['张开口笑哈哈。', '张开口笑哈哈'],
  },
  {
    id: 'mouth-result',
    src: mouthResult,
    texts: ['太棒了！你已经认识了口！'],
  },
]

export default voiceClips
