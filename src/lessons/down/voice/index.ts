import type { VoiceClip } from '@/audio/voice/types'

import downChar from './down-char.mp3'
import downCorrect from './down-correct.mp3'
import downLearnCharDi from './down-learn-char-di.mp3'
import downLearnCharLuo from './down-learn-char-luo.mp3'
import downLearnCharWang from './down-learn-char-wang.mp3'
import downLearnCharXiao from './down-learn-char-xiao.mp3'
import downLearnCharYu from './down-learn-char-yu.mp3'
import downLearnFinal from './down-learn-final.mp3'
import downLearnIntro from './down-learn-intro.mp3'
import downLearnSentence from './down-learn-sentence.mp3'
import downPlayDone from './down-play-done.mp3'
import downPlaySpeech from './down-play-speech.mp3'
import downPracticeListen from './down-practice-listen.mp3'
import downPracticePicture from './down-practice-picture.mp3'
import downPracticeShape from './down-practice-shape.mp3'
import downResult from './down-result.mp3'
import downSpeakChar from './down-speak-char.mp3'
import downSpeakSentence from './down-speak-sentence.mp3'
import downSpeakTargetSentence from './down-speak-target-sentence.mp3'
import downSpeakWord from './down-speak-word.mp3'
import downWordXiayu from './down-word-xiayu.mp3'
import downWriteDone from './down-write-done.mp3'
import downWriteSpeech from './down-write-speech.mp3'

/** 小雨滴往下落字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'down-char',
    src: downChar,
    texts: ['下', '下。'],
  },
  {
    id: 'down-correct',
    src: downCorrect,
    texts: ['答对了，这是「下」字。'],
  },
  {
    id: 'down-word-xiayu',
    src: downWordXiayu,
    texts: ['下雨'],
  },
  {
    id: 'down-play-speech',
    src: downPlaySpeech,
    texts: ['小雨滴挂在云朵上，想落到地面的水坑里。点一点云朵，帮小雨滴往下落吧！'],
  },
  {
    id: 'down-play-done',
    src: downPlayDone,
    texts: ['小雨滴都落下来啦！这就是上下的下。'],
  },
  {
    id: 'down-learn-intro',
    src: downLearnIntro,
    texts: ['看一遍「下」怎么写。下，上下的下。先写一横，中间一竖，右边再点一个点。'],
  },
  {
    id: 'down-learn-char-xiao',
    src: downLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'down-learn-char-yu',
    src: downLearnCharYu,
    texts: ['雨', '雨。'],
  },
  {
    id: 'down-learn-char-di',
    src: downLearnCharDi,
    texts: ['滴', '滴。'],
  },
  {
    id: 'down-learn-char-wang',
    src: downLearnCharWang,
    texts: ['往', '往。'],
  },
  {
    id: 'down-learn-char-luo',
    src: downLearnCharLuo,
    texts: ['落', '落。'],
  },
  {
    id: 'down-learn-sentence',
    src: downLearnSentence,
    texts: ['记住这句话：小雨滴往下落。'],
  },
  {
    id: 'down-learn-final',
    src: downLearnFinal,
    texts: ['落。小雨滴往下落！拼好啦！'],
  },
  {
    id: 'down-practice-listen',
    src: downPracticeListen,
    texts: ['听一听：上下的“下”字。请把它找出来。'],
  },
  {
    id: 'down-practice-picture',
    src: downPracticePicture,
    texts: ['小雨滴从云朵上落下来啦。请找出“下”字。'],
  },
  {
    id: 'down-practice-shape',
    src: downPracticeShape,
    texts: ['看字形：一横、一竖、右边一个点。哪个是“下”字？'],
  },
  {
    id: 'down-write-speech',
    src: downWriteSpeech,
    texts: ['记住上下的“下”：先写一横，中间写一竖，右边再点一个点。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'down-write-done',
    src: downWriteDone,
    texts: ['「下」写出来了'],
  },
  {
    id: 'down-speak-char',
    src: downSpeakChar,
    texts: ['请说 下。', '请说 下'],
  },
  {
    id: 'down-speak-word',
    src: downSpeakWord,
    texts: ['请说 下雨。', '请说 下雨'],
  },
  {
    id: 'down-speak-sentence',
    src: downSpeakSentence,
    texts: ['请说 小雨滴往下落。', '请说 小雨滴往下落'],
  },
  {
    id: 'down-speak-target-sentence',
    src: downSpeakTargetSentence,
    texts: ['小雨滴往下落。', '小雨滴往下落'],
  },
  {
    id: 'down-result',
    src: downResult,
    texts: ['太棒了！你已经认识上下的“下”字，还会读下雨啦！'],
  },
]

export default voiceClips
