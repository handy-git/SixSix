import type { VoiceClip } from '@/audio/voice/types'

import girlChar from './girl-char.mp3'
import girlCorrect from './girl-correct.mp3'
import girlLearnCharHa from './girl-learn-char-ha.mp3'
import girlLearnCharHai from './girl-learn-char-hai.mp3'
import girlLearnCharXiao3 from './girl-learn-char-xiao3.mp3'
import girlLearnCharXiao4 from './girl-learn-char-xiao4.mp3'
import girlLearnFinal from './girl-learn-final.mp3'
import girlLearnIntro from './girl-learn-intro.mp3'
import girlLearnSentence from './girl-learn-sentence.mp3'
import girlPlayDone from './girl-play-done.mp3'
import girlPlaySpeech from './girl-play-speech.mp3'
import girlPracticeListen from './girl-practice-listen.mp3'
import girlPracticePicture from './girl-practice-picture.mp3'
import girlPracticeShape from './girl-practice-shape.mp3'
import girlResult from './girl-result.mp3'
import girlSpeakChar from './girl-speak-char.mp3'
import girlSpeakSentence from './girl-speak-sentence.mp3'
import girlSpeakTargetSentence from './girl-speak-target-sentence.mp3'
import girlSpeakWord from './girl-speak-word.mp3'
import girlWordNuhai from './girl-word-nuhai.mp3'
import girlWriteDone from './girl-write-done.mp3'
import girlWriteSpeech from './girl-write-speech.mp3'

/** 女字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'girl-char',
    src: girlChar,
    texts: ['女', '女。'],
  },
  {
    id: 'girl-correct',
    src: girlCorrect,
    texts: ['答对了，这是「女」字。'],
  },
  {
    id: 'girl-word-nuhai',
    src: girlWordNuhai,
    texts: ['女孩'],
  },
  {
    id: 'girl-play-speech',
    src: girlPlaySpeech,
    texts: ['漂亮的小女孩来啦！把小花一朵一朵戴到她的发上，跟着读一遍「女」。'],
  },
  {
    id: 'girl-play-done',
    src: girlPlayDone,
    texts: ['三朵花都戴好啦！这个可爱的小女孩，就是女儿的女。'],
  },
  {
    id: 'girl-learn-intro',
    src: girlLearnIntro,
    texts: ['看一遍「女」怎么写。女，女孩的女。先写撇点，再写一撇，最后一横托住。'],
  },
  {
    id: 'girl-learn-char-xiao3',
    src: girlLearnCharXiao3,
    texts: ['小', '小。'],
  },
  {
    id: 'girl-learn-char-hai',
    src: girlLearnCharHai,
    texts: ['孩', '孩。'],
  },
  {
    id: 'girl-learn-char-xiao4',
    src: girlLearnCharXiao4,
    texts: ['笑', '笑。'],
  },
  {
    id: 'girl-learn-char-ha',
    src: girlLearnCharHa,
    texts: ['哈', '哈。'],
  },
  {
    id: 'girl-learn-sentence',
    src: girlLearnSentence,
    texts: ['记住这句话：小女孩笑哈哈。'],
  },
  {
    id: 'girl-learn-final',
    src: girlLearnFinal,
    texts: ['哈。小女孩笑哈哈！拼好啦！'],
  },
  {
    id: 'girl-practice-listen',
    src: girlPracticeListen,
    texts: ['听一听：女孩的“女”字。请把它找出来。'],
  },
  {
    id: 'girl-practice-picture',
    src: girlPracticePicture,
    texts: ['这是一个可爱的小女孩。请找出女孩的“女”字。'],
  },
  {
    id: 'girl-practice-shape',
    src: girlPracticeShape,
    texts: ['看字形：撇点、一撇、一横。哪个是女孩的“女”字？'],
  },
  {
    id: 'girl-write-speech',
    src: girlWriteSpeech,
    texts: ['记住女孩的“女”：先写撇点，再写一撇，最后一横托住。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'girl-write-done',
    src: girlWriteDone,
    texts: ['「女」写出来了'],
  },
  {
    id: 'girl-speak-char',
    src: girlSpeakChar,
    texts: ['请说 女。', '请说 女'],
  },
  {
    id: 'girl-speak-word',
    src: girlSpeakWord,
    texts: ['请说 女孩。', '请说 女孩'],
  },
  {
    id: 'girl-speak-sentence',
    src: girlSpeakSentence,
    texts: ['请说 小女孩笑哈哈。', '请说 小女孩笑哈哈'],
  },
  {
    id: 'girl-speak-target-sentence',
    src: girlSpeakTargetSentence,
    texts: ['小女孩笑哈哈。', '小女孩笑哈哈'],
  },
  {
    id: 'girl-result',
    src: girlResult,
    texts: ['太棒了！你已经认识了女孩的“女”字，还会读女孩啦！'],
  },
]

export default voiceClips
