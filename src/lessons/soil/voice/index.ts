import type { VoiceClip } from '@/audio/voice/types'

import soilChar from './soil-char.mp3'
import soilCorrect from './soil-correct.mp3'
import soilLearnCharHua from './soil-learn-char-hua.mp3'
import soilLearnCharLi from './soil-learn-char-li.mp3'
import soilLearnCharXiao from './soil-learn-char-xiao.mp3'
import soilLearnCharZai from './soil-learn-char-zai.mp3'
import soilLearnCharZhong from './soil-learn-char-zhong.mp3'
import soilLearnFinal from './soil-learn-final.mp3'
import soilLearnIntro from './soil-learn-intro.mp3'
import soilLearnSentence from './soil-learn-sentence.mp3'
import soilPlayDone from './soil-play-done.mp3'
import soilPlaySpeech from './soil-play-speech.mp3'
import soilPracticeListen from './soil-practice-listen.mp3'
import soilPracticePicture from './soil-practice-picture.mp3'
import soilPracticeShape from './soil-practice-shape.mp3'
import soilResult from './soil-result.mp3'
import soilSpeakChar from './soil-speak-char.mp3'
import soilSpeakSentence from './soil-speak-sentence.mp3'
import soilSpeakTargetSentence from './soil-speak-target-sentence.mp3'
import soilSpeakWord from './soil-speak-word.mp3'
import soilWordNitu from './soil-word-nitu.mp3'
import soilWriteDone from './soil-write-done.mp3'
import soilWriteSpeech from './soil-write-speech.mp3'

/** 土字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'soil-char',
    src: soilChar,
    texts: ['土', '土。'],
  },
  {
    id: 'soil-play-speech',
    src: soilPlaySpeech,
    texts: ['小种子躺在泥土里啦！点一点泥土把种子盖好，让它发芽开花吧！'],
  },
  {
    id: 'soil-play-done',
    src: soilPlayDone,
    texts: ['小花从土里钻出来啦！这就是泥土的“土”。'],
  },
  {
    id: 'soil-learn-intro',
    src: soilLearnIntro,
    texts: ['看一遍「土」怎么写。土，泥土的土。先写一横，中间一竖站下来，最后写一横托住。'],
  },
  {
    id: 'soil-learn-char-xiao',
    src: soilLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'soil-learn-char-hua',
    src: soilLearnCharHua,
    texts: ['花', '花。'],
  },
  {
    id: 'soil-learn-char-zhong',
    src: soilLearnCharZhong,
    texts: ['种', '种。'],
  },
  {
    id: 'soil-learn-char-zai',
    src: soilLearnCharZai,
    texts: ['在', '在。'],
  },
  {
    id: 'soil-learn-char-li',
    src: soilLearnCharLi,
    texts: ['里', '里。'],
  },
  {
    id: 'soil-learn-sentence',
    src: soilLearnSentence,
    texts: ['记住这句话：小花种在土里。'],
  },
  {
    id: 'soil-learn-final',
    src: soilLearnFinal,
    texts: ['里。小花种在土里！拼好啦！'],
  },
  {
    id: 'soil-word-nitu',
    src: soilWordNitu,
    texts: ['泥土'],
  },
  {
    id: 'soil-practice-listen',
    src: soilPracticeListen,
    texts: ['听一听：泥土的“土”字。请把它找出来。'],
  },
  {
    id: 'soil-practice-picture',
    src: soilPracticePicture,
    texts: ['这是软软的泥土，小花就长在土里。请找出“土”字。'],
  },
  {
    id: 'soil-practice-shape',
    src: soilPracticeShape,
    texts: ['看字形：上横短，下横长，一竖站在中间。哪个是“土”字？'],
  },
  {
    id: 'soil-correct',
    src: soilCorrect,
    texts: ['答对了，这是「土」字。'],
  },
  {
    id: 'soil-write-speech',
    src: soilWriteSpeech,
    texts: ['记住泥土的“土”：先写上面短横，再写中间一竖，最后写下面长横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'soil-write-done',
    src: soilWriteDone,
    texts: ['「土」写出来了'],
  },
  {
    id: 'soil-speak-char',
    src: soilSpeakChar,
    texts: ['请说 土。', '请说 土'],
  },
  {
    id: 'soil-speak-word',
    src: soilSpeakWord,
    texts: ['请说 泥土。', '请说 泥土'],
  },
  {
    id: 'soil-speak-sentence',
    src: soilSpeakSentence,
    texts: ['请说 小花种在土里。', '请说 小花种在土里'],
  },
  {
    id: 'soil-speak-target-sentence',
    src: soilSpeakTargetSentence,
    texts: ['小花种在土里。', '小花种在土里'],
  },
  {
    id: 'soil-result',
    src: soilResult,
    texts: ['太棒了！你已经认识泥土的“土”字，还会读泥土啦！'],
  },
]

export default voiceClips
