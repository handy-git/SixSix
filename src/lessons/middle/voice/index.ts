import type { VoiceClip } from '@/audio/voice/types'

import middleChar from './middle-char.mp3'
import middleCorrect from './middle-correct.mp3'
import middleLearnCharJian from './middle-learn-char-jian.mp3'
import middleLearnCharWo from './middle-learn-char-wo.mp3'
import middleLearnCharZai from './middle-learn-char-zai.mp3'
import middleLearnCharZhan from './middle-learn-char-zhan.mp3'
import middleLearnCharZheng from './middle-learn-char-zheng.mp3'
import middleLearnFinal from './middle-learn-final.mp3'
import middleLearnIntro from './middle-learn-intro.mp3'
import middleLearnSentence from './middle-learn-sentence.mp3'
import middlePlayDone from './middle-play-done.mp3'
import middlePlaySpeech from './middle-play-speech.mp3'
import middlePracticeListen from './middle-practice-listen.mp3'
import middlePracticePicture from './middle-practice-picture.mp3'
import middlePracticeShape from './middle-practice-shape.mp3'
import middleResult from './middle-result.mp3'
import middleSpeakChar from './middle-speak-char.mp3'
import middleSpeakSentence from './middle-speak-sentence.mp3'
import middleSpeakTargetSentence from './middle-speak-target-sentence.mp3'
import middleSpeakWord from './middle-speak-word.mp3'
import middleWordZhongjian from './middle-word-zhongjian.mp3'
import middleWriteDone from './middle-write-done.mp3'
import middleWriteSpeech from './middle-write-speech.mp3'

/** 中字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'middle-char',
    src: middleChar,
    texts: ['中', '中。'],
  },
  {
    id: 'middle-play-speech',
    src: middlePlaySpeech,
    texts: ['三个小动物排队站好啦！点一站在正中间的小动物，跟着读一遍“中”。'],
  },
  {
    id: 'middle-play-done',
    src: middlePlayDone,
    texts: ['找到正中间啦！这就是中间的“中”。'],
  },
  {
    id: 'middle-learn-intro',
    src: middleLearnIntro,
    texts: ['看一遍「中」怎么写。中，中间的中。先写中间一竖，再写横折，里面一横，最后一竖穿到底。'],
  },
  {
    id: 'middle-learn-char-wo',
    src: middleLearnCharWo,
    texts: ['我', '我。'],
  },
  {
    id: 'middle-learn-char-zhan',
    src: middleLearnCharZhan,
    texts: ['站', '站。'],
  },
  {
    id: 'middle-learn-char-zai',
    src: middleLearnCharZai,
    texts: ['在', '在。'],
  },
  {
    id: 'middle-learn-char-zheng',
    src: middleLearnCharZheng,
    texts: ['正', '正。'],
  },
  {
    id: 'middle-learn-char-jian',
    src: middleLearnCharJian,
    texts: ['间', '间。'],
  },
  {
    id: 'middle-learn-sentence',
    src: middleLearnSentence,
    texts: ['记住这句话：我站在正中间。'],
  },
  {
    id: 'middle-learn-final',
    src: middleLearnFinal,
    texts: ['间。我站在正中间！拼好啦！'],
  },
  {
    id: 'middle-word-zhongjian',
    src: middleWordZhongjian,
    texts: ['中间'],
  },
  {
    id: 'middle-practice-listen',
    src: middlePracticeListen,
    texts: ['听一听：中间的“中”字。请把它找出来。'],
  },
  {
    id: 'middle-practice-picture',
    src: middlePracticePicture,
    texts: ['小动物们站成一排，有一只站在正中间。请找出“中”字。'],
  },
  {
    id: 'middle-practice-shape',
    src: middlePracticeShape,
    texts: ['看字形：扁扁的门框，里面一横，一竖从中间穿过去。哪个是“中”字？'],
  },
  {
    id: 'middle-correct',
    src: middleCorrect,
    texts: ['答对了，这是「中」字。'],
  },
  {
    id: 'middle-write-speech',
    src: middleWriteSpeech,
    texts: ['记住中间的“中”：先写中间一竖，再写横折，接着写里面一横，最后一竖穿到底。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'middle-write-done',
    src: middleWriteDone,
    texts: ['「中」写出来了'],
  },
  {
    id: 'middle-speak-char',
    src: middleSpeakChar,
    texts: ['请说 中。', '请说 中'],
  },
  {
    id: 'middle-speak-word',
    src: middleSpeakWord,
    texts: ['请说 中间。', '请说 中间'],
  },
  {
    id: 'middle-speak-sentence',
    src: middleSpeakSentence,
    texts: ['请说 我站在正中间。', '请说 我站在正中间'],
  },
  {
    id: 'middle-speak-target-sentence',
    src: middleSpeakTargetSentence,
    texts: ['我站在正中间。', '我站在正中间'],
  },
  {
    id: 'middle-result',
    src: middleResult,
    texts: ['太棒了！你已经认识中间的“中”字，还会读中间啦！'],
  },
]

export default voiceClips
