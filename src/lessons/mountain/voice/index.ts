import type { VoiceClip } from '@/audio/voice/types'

import mountainChar from './mountain-char.mp3'
import mountainCorrect from './mountain-correct.mp3'
import mountainLearnCharFei from './mountain-learn-char-fei.mp3'
import mountainLearnCharNiao from './mountain-learn-char-niao.mp3'
import mountainLearnCharShang from './mountain-learn-char-shang.mp3'
import mountainLearnCharXiao from './mountain-learn-char-xiao.mp3'
import mountainLearnFinal from './mountain-learn-final.mp3'
import mountainLearnIntro from './mountain-learn-intro.mp3'
import mountainLearnSentence from './mountain-learn-sentence.mp3'
import mountainPlayDone from './mountain-play-done.mp3'
import mountainPlaySpeech from './mountain-play-speech.mp3'
import mountainPracticeListen from './mountain-practice-listen.mp3'
import mountainPracticePicture from './mountain-practice-picture.mp3'
import mountainPracticeShape from './mountain-practice-shape.mp3'
import mountainResult from './mountain-result.mp3'
import mountainSpeakChar from './mountain-speak-char.mp3'
import mountainSpeakSentence from './mountain-speak-sentence.mp3'
import mountainSpeakTargetSentence from './mountain-speak-target-sentence.mp3'
import mountainSpeakWord from './mountain-speak-word.mp3'
import mountainWordDashan from './mountain-word-dashan.mp3'
import mountainWriteDone from './mountain-write-done.mp3'
import mountainWriteSpeech from './mountain-write-speech.mp3'

/** 山字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'mountain-char',
    src: mountainChar,
    texts: ['山', '山。'],
  },
  {
    id: 'mountain-play-speech',
    src: mountainPlaySpeech,
    texts: ['小狐狸要爬小山啦！点亮山上的小脚印，跟着读一遍“山”。'],
  },
  {
    id: 'mountain-play-done',
    src: mountainPlayDone,
    texts: ['小狐狸爬到山顶啦！这就是大山的“山”。'],
  },
  {
    id: 'mountain-learn-intro',
    src: mountainLearnIntro,
    texts: ['看一遍「山」怎么写。山，大山的山。中间一竖高高立，左右两座小山连起来。'],
  },
  {
    id: 'mountain-learn-char-xiao',
    src: mountainLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'mountain-learn-char-niao',
    src: mountainLearnCharNiao,
    texts: ['鸟', '鸟。'],
  },
  {
    id: 'mountain-learn-char-fei',
    src: mountainLearnCharFei,
    texts: ['飞', '飞。'],
  },
  {
    id: 'mountain-learn-char-shang',
    src: mountainLearnCharShang,
    texts: ['上', '上。'],
  },
  {
    id: 'mountain-learn-sentence',
    src: mountainLearnSentence,
    texts: ['记住这句话：小鸟飞上山。'],
  },
  {
    id: 'mountain-learn-final',
    src: mountainLearnFinal,
    texts: ['山。小鸟飞上山！拼好啦！'],
  },
  {
    id: 'mountain-word-dashan',
    src: mountainWordDashan,
    texts: ['大山'],
  },
  {
    id: 'mountain-practice-listen',
    src: mountainPracticeListen,
    texts: ['听一听：大山的“山”字。请把它找出来。'],
  },
  {
    id: 'mountain-practice-picture',
    src: mountainPracticePicture,
    texts: ['这是高高的大山。请找出“山”字。'],
  },
  {
    id: 'mountain-practice-shape',
    src: mountainPracticeShape,
    texts: ['看字形：中间高，两边低，三座小山峰连在一起。哪个是“山”字？'],
  },
  {
    id: 'mountain-correct',
    src: mountainCorrect,
    texts: ['答对了，这是「山」字。'],
  },
  {
    id: 'mountain-write-speech',
    src: mountainWriteSpeech,
    texts: ['记住大山的“山”：先写中间高高的竖，再写左边竖折，最后写右边竖。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'mountain-write-done',
    src: mountainWriteDone,
    texts: ['「山」写出来了'],
  },
  {
    id: 'mountain-speak-char',
    src: mountainSpeakChar,
    texts: ['请说 山。', '请说 山'],
  },
  {
    id: 'mountain-speak-word',
    src: mountainSpeakWord,
    texts: ['请说 大山。', '请说 大山'],
  },
  {
    id: 'mountain-speak-sentence',
    src: mountainSpeakSentence,
    texts: ['请说 小鸟飞上山。', '请说 小鸟飞上山'],
  },
  {
    id: 'mountain-speak-target-sentence',
    src: mountainSpeakTargetSentence,
    texts: ['小鸟飞上山。', '小鸟飞上山'],
  },
  {
    id: 'mountain-result',
    src: mountainResult,
    texts: ['太棒了！你已经认识大山的“山”字，还会读大山啦！'],
  },
]

export default voiceClips
