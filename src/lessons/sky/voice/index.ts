import type { VoiceClip } from '@/audio/voice/types'

import skyChar from './sky-char.mp3'
import skyCorrect from './sky-correct.mp3'
import skyLearnCharDe from './sky-learn-char-de.mp3'
import skyLearnCharKong from './sky-learn-char-kong.mp3'
import skyLearnCharLan from './sky-learn-char-lan.mp3'
import skyLearnFinal from './sky-learn-final.mp3'
import skyLearnIntro from './sky-learn-intro.mp3'
import skyLearnSentence from './sky-learn-sentence.mp3'
import skyPlayDone from './sky-play-done.mp3'
import skyPlaySpeech from './sky-play-speech.mp3'
import skyPracticeListen from './sky-practice-listen.mp3'
import skyPracticePicture from './sky-practice-picture.mp3'
import skyPracticeShape from './sky-practice-shape.mp3'
import skyResult from './sky-result.mp3'
import skySpeakChar from './sky-speak-char.mp3'
import skySpeakSentence from './sky-speak-sentence.mp3'
import skySpeakTargetSentence from './sky-speak-target-sentence.mp3'
import skySpeakWord from './sky-speak-word.mp3'
import skyWordTiankong from './sky-word-tiankong.mp3'
import skyWriteDone from './sky-write-done.mp3'
import skyWriteSpeech from './sky-write-speech.mp3'

/** 天字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'sky-char',
    src: skyChar,
    texts: ['天', '天。'],
  },
  {
    id: 'sky-correct',
    src: skyCorrect,
    texts: ['答对了，这是「天」字。'],
  },
  {
    id: 'sky-word-tiankong',
    src: skyWordTiankong,
    texts: ['天空'],
  },
  {
    id: 'sky-play-speech',
    src: skyPlaySpeech,
    texts: ['放风筝啦！每放飞一只风筝，就跟着读一遍天空的「天」。'],
  },
  {
    id: 'sky-play-done',
    src: skyPlayDone,
    texts: ['三只风筝都飞上蓝天啦！它们都是天空的天。'],
  },
  {
    id: 'sky-learn-intro',
    src: skyLearnIntro,
    texts: ['看一遍「天」怎么写。天，天空的天。上面是两横，下面是人字。'],
  },
  {
    id: 'sky-learn-char-lan',
    src: skyLearnCharLan,
    texts: ['蓝', '蓝。'],
  },
  {
    id: 'sky-learn-char-de',
    src: skyLearnCharDe,
    texts: ['的', '的。'],
  },
  {
    id: 'sky-learn-char-kong',
    src: skyLearnCharKong,
    texts: ['空', '空。'],
  },
  {
    id: 'sky-learn-sentence',
    src: skyLearnSentence,
    texts: ['记住这句话：蓝蓝的天空。'],
  },
  {
    id: 'sky-learn-final',
    src: skyLearnFinal,
    texts: ['空。蓝蓝的天空！拼好啦！'],
  },
  {
    id: 'sky-practice-listen',
    src: skyPracticeListen,
    texts: ['听一听：天空的“天”字。请把它找出来。'],
  },
  {
    id: 'sky-practice-picture',
    src: skyPracticePicture,
    texts: ['这是蓝蓝的天空。请找出天空的“天”字。'],
  },
  {
    id: 'sky-practice-shape',
    src: skyPracticeShape,
    texts: ['看字形：上面是两横，下面是“人”。哪个是天空的“天”字？'],
  },
  {
    id: 'sky-write-speech',
    src: skyWriteSpeech,
    texts: ['记住天空的“天”：上面是两横，下面是人。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'sky-write-done',
    src: skyWriteDone,
    texts: ['「天」写出来了'],
  },
  {
    id: 'sky-speak-char',
    src: skySpeakChar,
    texts: ['请说 天。', '请说 天'],
  },
  {
    id: 'sky-speak-word',
    src: skySpeakWord,
    texts: ['请说 天空。', '请说 天空'],
  },
  {
    id: 'sky-speak-sentence',
    src: skySpeakSentence,
    texts: ['请说 天上飘着白云。', '请说 天上飘着白云'],
  },
  {
    id: 'sky-speak-target-sentence',
    src: skySpeakTargetSentence,
    texts: ['天上飘着白云。', '天上飘着白云'],
  },
  {
    id: 'sky-result',
    src: skyResult,
    texts: ['太棒了！你已经认识了天空的“天”字，还会读天空啦！'],
  },
]

export default voiceClips
