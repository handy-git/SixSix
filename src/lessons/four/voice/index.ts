import type { VoiceClip } from '@/audio/voice/types'

import fourChar from './four-char.mp3'
import fourCorrect from './four-correct.mp3'
import fourLearnCharGu from './four-learn-char-gu.mp3'
import fourLearnCharXiang from './four-learn-char-xiang.mp3'
import fourLearnCharXiao from './four-learn-char-xiao.mp3'
import fourLearnCharZhi from './four-learn-char-zhi.mp3'
import fourLearnFinal from './four-learn-final.mp3'
import fourLearnIntro from './four-learn-intro.mp3'
import fourLearnSentence from './four-learn-sentence.mp3'
import fourPlayDone from './four-play-done.mp3'
import fourPlaySpeech from './four-play-speech.mp3'
import fourPracticeListen from './four-practice-listen.mp3'
import fourPracticePicture from './four-practice-picture.mp3'
import fourPracticeShape from './four-practice-shape.mp3'
import fourResult from './four-result.mp3'
import fourSpeakChar from './four-speak-char.mp3'
import fourSpeakSentence from './four-speak-sentence.mp3'
import fourSpeakTargetSentence from './four-speak-target-sentence.mp3'
import fourSpeakWord from './four-speak-word.mp3'
import fourWordSige from './four-word-sige.mp3'
import fourWriteDone from './four-write-done.mp3'
import fourWriteSpeech from './four-write-speech.mp3'

/** 「四」字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'four-char',
    src: fourChar,
    texts: ['四', '四。'],
  },
  {
    id: 'four-play-speech',
    src: fourPlaySpeech,
    texts: ['咚咚咚！小鼓排成一排等着呢。点一点小鼓，把四只小鼓都敲响吧，跟着读一遍“四”。'],
  },
  {
    id: 'four-play-done',
    src: fourPlayDone,
    texts: ['四只小鼓都敲响啦！一二三四的四，就是这个四。'],
  },
  {
    id: 'four-learn-intro',
    src: fourLearnIntro,
    texts: ['看一遍「四」怎么写。四，一二三四的四。先写左边一竖，再写横折，然后里面一撇，接着写竖弯，最后底下一横，方方的一个大口框。'],
  },
  {
    id: 'four-learn-char-zhi',
    src: fourLearnCharZhi,
    texts: ['只', '只。'],
  },
  {
    id: 'four-learn-char-xiao',
    src: fourLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'four-learn-char-gu',
    src: fourLearnCharGu,
    texts: ['鼓', '鼓。'],
  },
  {
    id: 'four-learn-char-xiang',
    src: fourLearnCharXiang,
    texts: ['响', '响。'],
  },
  {
    id: 'four-learn-sentence',
    src: fourLearnSentence,
    texts: ['记住这句话：四只小鼓响。'],
  },
  {
    id: 'four-learn-final',
    src: fourLearnFinal,
    texts: ['响。四只小鼓响！拼好啦！'],
  },
  {
    id: 'four-practice-listen',
    src: fourPracticeListen,
    texts: ['听一听：一二三四的“四”字。请把它找出来。'],
  },
  {
    id: 'four-practice-picture',
    src: fourPracticePicture,
    texts: ['四只小鼓排成一排。请找出“四”字。'],
  },
  {
    id: 'four-practice-shape',
    src: fourPracticeShape,
    texts: ['看字形：大口框里面有一撇一竖弯。哪个是“四”字？'],
  },
  {
    id: 'four-correct',
    src: fourCorrect,
    texts: ['答对了，这是「四」字。'],
  },
  {
    id: 'four-write-speech',
    src: fourWriteSpeech,
    texts: ['记住一二三四的“四”：先写左边一竖，再写横折，然后写里面一撇，接着写竖弯，最后写底下一横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'four-write-done',
    src: fourWriteDone,
    texts: ['「四」写出来了'],
  },
  {
    id: 'four-speak-char',
    src: fourSpeakChar,
    texts: ['请说 四。', '请说 四'],
  },
  {
    id: 'four-speak-word',
    src: fourSpeakWord,
    texts: ['请说 四个。', '请说 四个'],
  },
  {
    id: 'four-word-sige',
    src: fourWordSige,
    texts: ['四个'],
  },
  {
    id: 'four-speak-sentence',
    src: fourSpeakSentence,
    texts: ['请说 四只小鼓响。', '请说 四只小鼓响'],
  },
  {
    id: 'four-speak-target-sentence',
    src: fourSpeakTargetSentence,
    texts: ['四只小鼓响。', '四只小鼓响'],
  },
  {
    id: 'four-result',
    src: fourResult,
    texts: ['太棒了！你已经认识一二三四的“四”字，还会读四个啦！'],
  },
]

export default voiceClips
