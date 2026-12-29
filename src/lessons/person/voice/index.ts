import type { VoiceClip } from '@/audio/voice/types'

import personChar from './person-char.mp3'
import personCorrect from './person-correct.mp3'
import personWordJiaren from './person-word-jiaren.mp3'
import personPlaySpeech from './person-play-speech.mp3'
import personPlayDone from './person-play-done.mp3'
import personLearnIntro from './person-learn-intro.mp3'
import personLearnCharYi from './person-learn-char-yi.mp3'
import personLearnCharJia from './person-learn-char-jia.mp3'
import personLearnCharShou from './person-learn-char-shou.mp3'
import personLearnCharLa from './person-learn-char-la.mp3'
import personLearnSentence from './person-learn-sentence.mp3'
import personLearnFinal from './person-learn-final.mp3'
import personPracticeListen from './person-practice-listen.mp3'
import personPracticePicture from './person-practice-picture.mp3'
import personPracticeShape from './person-practice-shape.mp3'
import personWriteSpeech from './person-write-speech.mp3'
import personWriteDone from './person-write-done.mp3'
import personSpeakChar from './person-speak-char.mp3'
import personSpeakWord from './person-speak-word.mp3'
import personSpeakSentence from './person-speak-sentence.mp3'
import personSpeakTargetSentence from './person-speak-target-sentence.mp3'
import personResult from './person-result.mp3'

/** 一家人手拉手字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'person-char',
    src: personChar,
    texts: ['人', '人。'],
  },
  {
    id: 'person-correct',
    src: personCorrect,
    texts: ['答对了，这是「人」字。'],
  },
  {
    id: 'person-word-jiaren',
    src: personWordJiaren,
    texts: ['家人'],
  },
  {
    id: 'person-play-speech',
    src: personPlaySpeech,
    texts: ['一家人手拉手，真开心！把一个一个小人儿牵到队伍里，跟着读一遍“人”。'],
  },
  {
    id: 'person-play-done',
    src: personPlayDone,
    texts: ['一家人都排好队啦！这就是大人、家人的“人”。'],
  },
  {
    id: 'person-learn-intro',
    src: personLearnIntro,
    texts: ['看一遍「人」怎么写。人，大人的人。先写一撇向左下，再写一捺向右下，撇捺张开像两条腿。'],
  },
  {
    id: 'person-learn-char-yi',
    src: personLearnCharYi,
    texts: ['一', '一。'],
  },
  {
    id: 'person-learn-char-jia',
    src: personLearnCharJia,
    texts: ['家', '家。'],
  },
  {
    id: 'person-learn-char-shou',
    src: personLearnCharShou,
    texts: ['手', '手。'],
  },
  {
    id: 'person-learn-char-la',
    src: personLearnCharLa,
    texts: ['拉', '拉。'],
  },
  {
    id: 'person-learn-sentence',
    src: personLearnSentence,
    texts: ['记住这句话：一家人手拉手。'],
  },
  {
    id: 'person-learn-final',
    src: personLearnFinal,
    texts: ['手。一家人手拉手！拼好啦！'],
  },
  {
    id: 'person-practice-listen',
    src: personPracticeListen,
    texts: ['听一听：大人的“人”字。请把它找出来。'],
  },
  {
    id: 'person-practice-picture',
    src: personPracticePicture,
    texts: ['一家人排排队、手拉手。请找出“人”字。'],
  },
  {
    id: 'person-practice-shape',
    src: personPracticeShape,
    texts: ['看字形：一撇一捺，撇捺张开像两条腿。哪个是“人”字？'],
  },
  {
    id: 'person-write-speech',
    src: personWriteSpeech,
    texts: ['记住大人的“人”：先写一撇，从右上往左下落笔，再写一捺，从左上往右下张开。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'person-write-done',
    src: personWriteDone,
    texts: ['「人」写出来了'],
  },
  {
    id: 'person-speak-char',
    src: personSpeakChar,
    texts: ['请说 人。', '请说 人'],
  },
  {
    id: 'person-speak-word',
    src: personSpeakWord,
    texts: ['请说 家人。', '请说 家人'],
  },
  {
    id: 'person-speak-sentence',
    src: personSpeakSentence,
    texts: ['请说 一家人手拉手。', '请说 一家人手拉手'],
  },
  {
    id: 'person-speak-target-sentence',
    src: personSpeakTargetSentence,
    texts: ['一家人手拉手。', '一家人手拉手'],
  },
  {
    id: 'person-result',
    src: personResult,
    texts: ['太棒了！你已经认识大人的“人”字，还会读家人啦！'],
  },
]

export default voiceClips
