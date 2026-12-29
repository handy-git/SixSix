import type { VoiceClip } from '@/audio/voice/types'

import tallChar from './tall-char.mp3'
import tallCorrect from './tall-correct.mp3'
import tallLearnCharDa from './tall-learn-char-da.mp3'
import tallLearnCharLou from './tall-learn-char-lou.mp3'
import tallLearnCharZhen from './tall-learn-char-zhen.mp3'
import tallLearnFinal from './tall-learn-final.mp3'
import tallLearnIntro from './tall-learn-intro.mp3'
import tallLearnSentence from './tall-learn-sentence.mp3'
import tallPlayDone from './tall-play-done.mp3'
import tallPlaySpeech from './tall-play-speech.mp3'
import tallPracticeListen from './tall-practice-listen.mp3'
import tallPracticePicture from './tall-practice-picture.mp3'
import tallPracticeShape from './tall-practice-shape.mp3'
import tallResult from './tall-result.mp3'
import tallSpeakChar from './tall-speak-char.mp3'
import tallSpeakSentence from './tall-speak-sentence.mp3'
import tallSpeakTargetSentence from './tall-speak-target-sentence.mp3'
import tallSpeakWord from './tall-speak-word.mp3'
import tallWordLou from './tall-word-lou.mp3'
import tallWriteDone from './tall-write-done.mp3'
import tallWriteSpeech from './tall-write-speech.mp3'

/** 堆积木盖高楼字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'tall-char',
    src: tallChar,
    texts: ['高', '高。'],
  },
  {
    id: 'tall-correct',
    src: tallCorrect,
    texts: ['答对了，这是「高」字。'],
  },
  {
    id: 'tall-word-lou',
    src: tallWordLou,
    texts: ['高楼'],
  },
  {
    id: 'tall-play-speech',
    src: tallPlaySpeech,
    texts: ['草地上散落着小积木啦！点一点积木，一层一层堆到大楼上，把大楼盖得高高的，跟着读一遍「高」。'],
  },
  {
    id: 'tall-play-done',
    src: tallPlayDone,
    texts: ['大楼盖得好高呀！这就是高高的「高」字。'],
  },
  {
    id: 'tall-learn-intro',
    src: tallLearnIntro,
    texts: ['看一遍「高」怎么写。高，高高的高。点横在最上面，中间一个小口，下面口字框裹着一横，最后封口写横。'],
  },
  {
    id: 'tall-learn-char-da',
    src: tallLearnCharDa,
    texts: ['大', '大。'],
  },
  {
    id: 'tall-learn-char-lou',
    src: tallLearnCharLou,
    texts: ['楼', '楼。'],
  },
  {
    id: 'tall-learn-char-zhen',
    src: tallLearnCharZhen,
    texts: ['真', '真。'],
  },
  {
    id: 'tall-learn-sentence',
    src: tallLearnSentence,
    texts: ['记住这句话：大楼真高。'],
  },
  {
    id: 'tall-learn-final',
    src: tallLearnFinal,
    texts: ['高。大楼真高！拼好啦！'],
  },
  {
    id: 'tall-practice-listen',
    src: tallPracticeListen,
    texts: ['听一听：高高的“高”字。请把它找出来。'],
  },
  {
    id: 'tall-practice-picture',
    src: tallPracticePicture,
    texts: ['这是一座盖得高高的大楼。请找出高高的“高”字。'],
  },
  {
    id: 'tall-practice-shape',
    src: tallPracticeShape,
    texts: ['看字形：点横在上，中间一个小口。哪个是高高的“高”字？'],
  },
  {
    id: 'tall-write-speech',
    src: tallWriteSpeech,
    texts: ['记住高高的“高”：先写上面的点和横，再写中间的竖和横折，中间一横；接着左边竖，右边横折钩，再写竖、横折，最后封口写一横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'tall-write-done',
    src: tallWriteDone,
    texts: ['「高」写出来了'],
  },
  {
    id: 'tall-speak-char',
    src: tallSpeakChar,
    texts: ['请说 高。', '请说 高'],
  },
  {
    id: 'tall-speak-word',
    src: tallSpeakWord,
    texts: ['请说 高楼。', '请说 高楼'],
  },
  {
    id: 'tall-speak-sentence',
    src: tallSpeakSentence,
    texts: ['请说 大楼真高。', '请说 大楼真高'],
  },
  {
    id: 'tall-speak-target-sentence',
    src: tallSpeakTargetSentence,
    texts: ['大楼真高。', '大楼真高'],
  },
  {
    id: 'tall-result',
    src: tallResult,
    texts: ['太棒了！你已经认识了高高的“高”字，还会读高楼啦！'],
  },
]

export default voiceClips
