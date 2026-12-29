import type { VoiceClip } from '@/audio/voice/types'

import powerChar from './power-char.mp3'
import powerCorrect from './power-correct.mp3'
import powerLearnCharBa from './power-learn-char-ba.mp3'
import powerLearnCharBo from './power-learn-char-bo.mp3'
import powerLearnCharDa from './power-learn-char-da.mp3'
import powerLearnCharLuo from './power-learn-char-luo.mp3'
import powerLearnFinal from './power-learn-final.mp3'
import powerLearnIntro from './power-learn-intro.mp3'
import powerLearnSentence from './power-learn-sentence.mp3'
import powerPlayDone from './power-play-done.mp3'
import powerPlaySpeech from './power-play-speech.mp3'
import powerPracticeListen from './power-practice-listen.mp3'
import powerPracticePicture from './power-practice-picture.mp3'
import powerPracticeShape from './power-practice-shape.mp3'
import powerResult from './power-result.mp3'
import powerSpeakChar from './power-speak-char.mp3'
import powerSpeakSentence from './power-speak-sentence.mp3'
import powerSpeakTargetSentence from './power-speak-target-sentence.mp3'
import powerSpeakWord from './power-speak-word.mp3'
import powerWordLiqi from './power-word-liqi.mp3'
import powerWriteDone from './power-write-done.mp3'
import powerWriteSpeech from './power-write-speech.mp3'

/** 力字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'power-char',
    src: powerChar,
    texts: ['力', '力。'],
  },
  {
    id: 'power-play-speech',
    src: powerPlaySpeech,
    texts: ['大萝卜长在地里，又大又结实！点一点萝卜，和小狐狸一起使劲拔出来，跟着读一遍“力”。'],
  },
  {
    id: 'power-play-done',
    src: powerPlayDone,
    texts: ['拔出来啦！这就是力气的“力”。'],
  },
  {
    id: 'power-learn-intro',
    src: powerLearnIntro,
    texts: ['看一遍「力」怎么写。力，力气的力。先写横折钩，再写一撇，胳膊一弯，力气就出来啦。'],
  },
  {
    id: 'power-learn-char-da',
    src: powerLearnCharDa,
    texts: ['大', '大。'],
  },
  {
    id: 'power-learn-char-ba',
    src: powerLearnCharBa,
    texts: ['拔', '拔。'],
  },
  {
    id: 'power-learn-char-luo',
    src: powerLearnCharLuo,
    texts: ['萝', '萝。'],
  },
  {
    id: 'power-learn-char-bo',
    src: powerLearnCharBo,
    texts: ['卜', '卜。'],
  },
  {
    id: 'power-learn-sentence',
    src: powerLearnSentence,
    texts: ['记住这句话：大力拔萝卜。'],
  },
  {
    id: 'power-learn-final',
    src: powerLearnFinal,
    texts: ['卜。大力拔萝卜！拼好啦！'],
  },
  {
    id: 'power-word-liqi',
    src: powerWordLiqi,
    texts: ['力气'],
  },
  {
    id: 'power-practice-listen',
    src: powerPracticeListen,
    texts: ['听一听：力气的“力”字。请把它找出来。'],
  },
  {
    id: 'power-practice-picture',
    src: powerPracticePicture,
    texts: ['拔萝卜要用上大力气呀。请找出“力”字。'],
  },
  {
    id: 'power-practice-shape',
    src: powerPracticeShape,
    texts: ['看字形：先横折钩，再一撇。哪个是“力”字？'],
  },
  {
    id: 'power-correct',
    src: powerCorrect,
    texts: ['答对了，这是「力」字。'],
  },
  {
    id: 'power-write-speech',
    src: powerWriteSpeech,
    texts: ['记住力气的“力”：先写横折钩，再写一撇。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'power-write-done',
    src: powerWriteDone,
    texts: ['「力」写出来了'],
  },
  {
    id: 'power-speak-char',
    src: powerSpeakChar,
    texts: ['请说 力。', '请说 力'],
  },
  {
    id: 'power-speak-word',
    src: powerSpeakWord,
    texts: ['请说 力气。', '请说 力气'],
  },
  {
    id: 'power-speak-sentence',
    src: powerSpeakSentence,
    texts: ['请说 大力拔萝卜。', '请说 大力拔萝卜'],
  },
  {
    id: 'power-speak-target-sentence',
    src: powerSpeakTargetSentence,
    texts: ['大力拔萝卜。', '大力拔萝卜'],
  },
  {
    id: 'power-result',
    src: powerResult,
    texts: ['太棒了！你已经认识力气的“力”字，还会读力气啦！'],
  },
]

export default voiceClips
