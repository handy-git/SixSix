import type { VoiceClip } from '@/audio/voice/types'

import rainChar from './rain-char.mp3'
import rainCorrect from './rain-correct.mp3'
import rainLearnCharDa from './rain-learn-char-da.mp3'
import rainLearnCharDi from './rain-learn-char-di.mp3'
import rainLearnCharXiao from './rain-learn-char-xiao.mp3'
import rainLearnFinal from './rain-learn-final.mp3'
import rainLearnIntro from './rain-learn-intro.mp3'
import rainLearnSentence from './rain-learn-sentence.mp3'
import rainPlayDone from './rain-play-done.mp3'
import rainPlaySpeech from './rain-play-speech.mp3'
import rainPracticeListen from './rain-practice-listen.mp3'
import rainPracticePicture from './rain-practice-picture.mp3'
import rainPracticeShape from './rain-practice-shape.mp3'
import rainResult from './rain-result.mp3'
import rainSpeakChar from './rain-speak-char.mp3'
import rainSpeakSentence from './rain-speak-sentence.mp3'
import rainSpeakTargetSentence from './rain-speak-target-sentence.mp3'
import rainSpeakWord from './rain-speak-word.mp3'
import rainWordYusan from './rain-word-yusan.mp3'
import rainWriteDone from './rain-write-done.mp3'
import rainWriteSpeech from './rain-write-speech.mp3'

/** 撑伞接雨滴字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'rain-char',
    src: rainChar,
    texts: ['雨', '雨。'],
  },
  {
    id: 'rain-correct',
    src: rainCorrect,
    texts: ['答对了，这是「雨」字。'],
  },
  {
    id: 'rain-word-yusan',
    src: rainWordYusan,
    texts: ['雨伞'],
  },
  {
    id: 'rain-play-speech',
    src: rainPlaySpeech,
    texts: ['哗啦啦，下雨啦！小狐狸撑着小伞，点一点落下来的雨滴，把它们接到小伞上吧！'],
  },
  {
    id: 'rain-play-done',
    src: rainPlayDone,
    texts: ['接了好多雨滴！这就是下雨的雨。'],
  },
  {
    id: 'rain-learn-intro',
    src: rainLearnIntro,
    texts: ['看一遍「雨」怎么写。雨，下雨的雨。上面一横和横折钩，中间一竖，再写四个点。'],
  },
  {
    id: 'rain-learn-char-xiao',
    src: rainLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'rain-learn-char-di',
    src: rainLearnCharDi,
    texts: ['滴', '滴。'],
  },
  {
    id: 'rain-learn-char-da',
    src: rainLearnCharDa,
    texts: ['答', '答。'],
  },
  {
    id: 'rain-learn-sentence',
    src: rainLearnSentence,
    texts: ['记住这句话：小雨滴答滴答。'],
  },
  {
    id: 'rain-learn-final',
    src: rainLearnFinal,
    texts: ['答。小雨滴答滴答！拼好啦！'],
  },
  {
    id: 'rain-practice-listen',
    src: rainPracticeListen,
    texts: ['滴答，雨滴落下来啦。请找出「雨」字。'],
  },
  {
    id: 'rain-practice-picture',
    src: rainPracticePicture,
    texts: ['小伞下接着落下来的雨滴。请找出「雨」字。'],
  },
  {
    id: 'rain-practice-shape',
    src: rainPracticeShape,
    texts: ['看字形：屋顶立柱，下面四个点。哪个是「雨」字？'],
  },
  {
    id: 'rain-write-speech',
    src: rainWriteSpeech,
    texts: ['记住下雨的“雨”：先写一横，再写竖和横折钩，中间一竖，最后写四个点。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'rain-write-done',
    src: rainWriteDone,
    texts: ['「雨」写出来了'],
  },
  {
    id: 'rain-speak-char',
    src: rainSpeakChar,
    texts: ['请说 雨。', '请说 雨'],
  },
  {
    id: 'rain-speak-word',
    src: rainSpeakWord,
    texts: ['请说 雨伞。', '请说 雨伞'],
  },
  {
    id: 'rain-speak-sentence',
    src: rainSpeakSentence,
    texts: ['请说 小雨滴答滴答。', '请说 小雨滴答滴答'],
  },
  {
    id: 'rain-speak-target-sentence',
    src: rainSpeakTargetSentence,
    texts: ['小雨滴答滴答。', '小雨滴答滴答'],
  },
  {
    id: 'rain-result',
    src: rainResult,
    texts: ['太棒了！你已经认识了下雨的雨！'],
  },
]

export default voiceClips
