import type { VoiceClip } from '@/audio/voice/types'

import ziChar from './zi-char.mp3'
import ziCorrect from './zi-correct.mp3'
import ziWordZhong from './zi-word-zhong.mp3'
import ziPlaySpeech from './zi-play-speech.mp3'
import ziPlayDone from './zi-play-done.mp3'
import ziLearnIntro from './zi-learn-intro.mp3'
import ziLearnCharXiao from './zi-learn-char-xiao.mp3'
import ziLearnCharZhong from './zi-learn-char-zhong.mp3'
import ziLearnCharFa from './zi-learn-char-fa.mp3'
import ziLearnCharYa from './zi-learn-char-ya.mp3'
import ziLearnCharLe from './zi-learn-char-le.mp3'
import ziLearnSentence from './zi-learn-sentence.mp3'
import ziLearnFinal from './zi-learn-final.mp3'
import ziPracticeListen from './zi-practice-listen.mp3'
import ziPracticePicture from './zi-practice-picture.mp3'
import ziPracticeShape from './zi-practice-shape.mp3'
import ziWriteSpeech from './zi-write-speech.mp3'
import ziWriteDone from './zi-write-done.mp3'
import ziSpeakChar from './zi-speak-char.mp3'
import ziSpeakWord from './zi-speak-word.mp3'
import ziSpeakSentence from './zi-speak-sentence.mp3'
import ziSpeakTargetSentence from './zi-speak-target-sentence.mp3'
import ziResult from './zi-result.mp3'

/** 小种子发芽字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'zi-char',
    src: ziChar,
    texts: ['子', '子。'],
  },
  {
    id: 'zi-correct',
    src: ziCorrect,
    texts: ['答对了，这是「子」字。'],
  },
  {
    id: 'zi-word-zhong',
    src: ziWordZhong,
    texts: ['种子'],
  },
  {
    id: 'zi-play-speech',
    src: ziPlaySpeech,
    texts: ['小种子躺在泥土里。点一点种子，给它浇水，看着它发芽，跟着读一遍“子”。'],
  },
  {
    id: 'zi-play-done',
    src: ziPlayDone,
    texts: ['三粒小种子都发芽啦！这就是种子、孩子的“子”。'],
  },
  {
    id: 'zi-learn-intro',
    src: ziLearnIntro,
    texts: ['看一遍「子」怎么写。子，种子的子。先写横撇，再写竖钩，最后写一横。'],
  },
  {
    id: 'zi-learn-char-xiao',
    src: ziLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'zi-learn-char-zhong',
    src: ziLearnCharZhong,
    texts: ['种', '种。'],
  },
  {
    id: 'zi-learn-char-fa',
    src: ziLearnCharFa,
    texts: ['发', '发。'],
  },
  {
    id: 'zi-learn-char-ya',
    src: ziLearnCharYa,
    texts: ['芽', '芽。'],
  },
  {
    id: 'zi-learn-char-le',
    src: ziLearnCharLe,
    texts: ['了', '了。'],
  },
  {
    id: 'zi-learn-sentence',
    src: ziLearnSentence,
    texts: ['记住这句话：小种子发芽了。'],
  },
  {
    id: 'zi-learn-final',
    src: ziLearnFinal,
    texts: ['了。小种子发芽了！拼好啦！'],
  },
  {
    id: 'zi-practice-listen',
    src: ziPracticeListen,
    texts: ['听一听：种子的“子”字。请把它找出来。'],
  },
  {
    id: 'zi-practice-picture',
    src: ziPracticePicture,
    texts: ['这是一粒小种子。请找出“子”字。'],
  },
  {
    id: 'zi-practice-shape',
    src: ziPracticeShape,
    texts: ['看字形：先写横撇，再写竖钩，最后写一横。哪个是种子的“子”字？'],
  },
  {
    id: 'zi-write-speech',
    src: ziWriteSpeech,
    texts: ['记住种子的“子”：先写横撇，再写竖钩，最后写一横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'zi-write-done',
    src: ziWriteDone,
    texts: ['「子」写出来了'],
  },
  {
    id: 'zi-speak-char',
    src: ziSpeakChar,
    texts: ['请说 子。', '请说 子'],
  },
  {
    id: 'zi-speak-word',
    src: ziSpeakWord,
    texts: ['请说 种子。', '请说 种子'],
  },
  {
    id: 'zi-speak-sentence',
    src: ziSpeakSentence,
    texts: ['请说 小种子发芽了。', '请说 小种子发芽了'],
  },
  {
    id: 'zi-speak-target-sentence',
    src: ziSpeakTargetSentence,
    texts: ['小种子发芽了。', '小种子发芽了'],
  },
  {
    id: 'zi-result',
    src: ziResult,
    texts: ['太棒了！你已经认识种子的“子”字，还会读种子啦！'],
  },
]

export default voiceClips
