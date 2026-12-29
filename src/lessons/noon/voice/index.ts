import type { VoiceClip } from '@/audio/voice/types'

import noonChar from './noon-char.mp3'
import noonCorrect from './noon-correct.mp3'
import noonLearnCharChi from './noon-learn-char-chi.mp3'
import noonLearnCharFan from './noon-learn-char-fan.mp3'
import noonLearnCharZhong from './noon-learn-char-zhong.mp3'
import noonLearnFinal from './noon-learn-final.mp3'
import noonLearnIntro from './noon-learn-intro.mp3'
import noonLearnSentence from './noon-learn-sentence.mp3'
import noonPlayDone from './noon-play-done.mp3'
import noonPlaySpeech from './noon-play-speech.mp3'
import noonPracticeListen from './noon-practice-listen.mp3'
import noonPracticePicture from './noon-practice-picture.mp3'
import noonPracticeShape from './noon-practice-shape.mp3'
import noonResult from './noon-result.mp3'
import noonSpeakChar from './noon-speak-char.mp3'
import noonSpeakSentence from './noon-speak-sentence.mp3'
import noonSpeakTargetSentence from './noon-speak-target-sentence.mp3'
import noonSpeakWord from './noon-speak-word.mp3'
import noonWordZhongwu from './noon-word-zhongwu.mp3'
import noonWriteDone from './noon-write-done.mp3'
import noonWriteSpeech from './noon-write-speech.mp3'

/** 中午主题「午」字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'noon-char',
    src: noonChar,
    texts: ['午', '午。'],
  },
  {
    id: 'noon-play-speech',
    src: noonPlaySpeech,
    texts: ['中午到啦！时钟还没走到十二点呢。点一点钟周围的小光斑，把指针拨到正上方，跟着读一遍“午”。'],
  },
  {
    id: 'noon-play-done',
    src: noonPlayDone,
    texts: ['时钟走到十二点啦！这就是中午的“午”。'],
  },
  {
    id: 'noon-learn-intro',
    src: noonLearnIntro,
    texts: ['看一遍「午」怎么写。午，中午的午。先写上面一撇，再写一横，再写一横，最后中间一竖穿下来。'],
  },
  {
    id: 'noon-learn-sentence',
    src: noonLearnSentence,
    texts: ['记住这句话：中午吃午饭。'],
  },
  {
    id: 'noon-learn-char-zhong',
    src: noonLearnCharZhong,
    texts: ['中', '中。'],
  },
  {
    id: 'noon-learn-char-chi',
    src: noonLearnCharChi,
    texts: ['吃', '吃。'],
  },
  {
    id: 'noon-learn-char-fan',
    src: noonLearnCharFan,
    texts: ['饭', '饭。'],
  },
  {
    id: 'noon-learn-final',
    src: noonLearnFinal,
    texts: ['饭。中午吃午饭！拼好啦！'],
  },
  {
    id: 'noon-practice-listen',
    src: noonPracticeListen,
    texts: ['听一听：中午的“午”字。请把它找出来。'],
  },
  {
    id: 'noon-practice-picture',
    src: noonPracticePicture,
    texts: ['这是中午十二点的挂钟。请找出“午”字。'],
  },
  {
    id: 'noon-practice-shape',
    src: noonPracticeShape,
    texts: ['看字形：上面一撇，两横一竖穿下来。哪个是“午”字？'],
  },
  {
    id: 'noon-correct',
    src: noonCorrect,
    texts: ['答对了，这是「午」字。'],
  },
  {
    id: 'noon-write-speech',
    src: noonWriteSpeech,
    texts: ['记住中午的“午”：先写上面一撇，再写一横，再写一横，最后中间一竖穿下来。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'noon-write-done',
    src: noonWriteDone,
    texts: ['「午」写出来了'],
  },
  {
    id: 'noon-speak-char',
    src: noonSpeakChar,
    texts: ['请说 午。', '请说 午'],
  },
  {
    id: 'noon-speak-word',
    src: noonSpeakWord,
    texts: ['请说 中午。', '请说 中午'],
  },
  {
    id: 'noon-word-zhongwu',
    src: noonWordZhongwu,
    texts: ['中午'],
  },
  {
    id: 'noon-speak-sentence',
    src: noonSpeakSentence,
    texts: ['请说 中午吃午饭。', '请说 中午吃午饭'],
  },
  {
    id: 'noon-speak-target-sentence',
    src: noonSpeakTargetSentence,
    texts: ['中午吃午饭', '中午吃午饭。'],
  },
  {
    id: 'noon-result',
    src: noonResult,
    texts: ['太棒了！你已经认识中午的“午”字，还会读中午啦！'],
  },
]

export default voiceClips
