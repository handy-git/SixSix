import type { VoiceClip } from '@/audio/voice/types'

import moonChar from './moon-char.mp3'
import moonCorrect from './moon-correct.mp3'
import moonLearnCharDe from './moon-learn-char-de.mp3'
import moonLearnCharLiang from './moon-learn-char-liang.mp3'
import moonLearnCharWan from './moon-learn-char-wan.mp3'
import moonLearnFinal from './moon-learn-final.mp3'
import moonLearnIntro from './moon-learn-intro.mp3'
import moonLearnSentence from './moon-learn-sentence.mp3'
import moonPlayDone from './moon-play-done.mp3'
import moonPlaySpeech from './moon-play-speech.mp3'
import moonPracticeListen from './moon-practice-listen.mp3'
import moonPracticePicture from './moon-practice-picture.mp3'
import moonPracticeShape from './moon-practice-shape.mp3'
import moonResult from './moon-result.mp3'
import moonSpeakChar from './moon-speak-char.mp3'
import moonSpeakSentence from './moon-speak-sentence.mp3'
import moonSpeakTargetSentence from './moon-speak-target-sentence.mp3'
import moonSpeakWord from './moon-speak-word.mp3'
import moonWordYueliang from './moon-word-yueliang.mp3'
import moonWriteDone from './moon-write-done.mp3'
import moonWriteSpeech from './moon-write-speech.mp3'

/** 弯弯的月亮字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'moon-char',
    src: moonChar,
    texts: ['月', '月。'],
  },
  {
    id: 'moon-correct',
    src: moonCorrect,
    texts: ['答对了，这是「月」字。'],
  },
  {
    id: 'moon-word-yueliang',
    src: moonWordYueliang,
    texts: ['月亮'],
  },
  {
    id: 'moon-play-speech',
    src: moonPlaySpeech,
    texts: ['弯弯的月亮躲在云后面啦！点一点，把挡月亮的云拨开，月亮就出来啦！'],
  },
  {
    id: 'moon-play-done',
    src: moonPlayDone,
    texts: ['月亮出来啦！这就是月亮的月。'],
  },
  {
    id: 'moon-learn-intro',
    src: moonLearnIntro,
    texts: ['看一遍「月」怎么写。月，月亮的月。外面是弯弯的月亮框，里面两横。'],
  },
  {
    id: 'moon-learn-char-wan',
    src: moonLearnCharWan,
    texts: ['弯', '弯。'],
  },
  {
    id: 'moon-learn-char-de',
    src: moonLearnCharDe,
    texts: ['的', '的。'],
  },
  {
    id: 'moon-learn-char-liang',
    src: moonLearnCharLiang,
    texts: ['亮', '亮。'],
  },
  {
    id: 'moon-learn-sentence',
    src: moonLearnSentence,
    texts: ['记住这句话：弯弯的月亮。'],
  },
  {
    id: 'moon-learn-final',
    src: moonLearnFinal,
    texts: ['亮。弯弯的月亮！拼好啦！'],
  },
  {
    id: 'moon-practice-listen',
    src: moonPracticeListen,
    texts: ['听一听：月亮的“月”字。请把它找出来。'],
  },
  {
    id: 'moon-practice-picture',
    src: moonPracticePicture,
    texts: ['夜空中挂着弯弯的月亮。请找出月亮的“月”字。'],
  },
  {
    id: 'moon-practice-shape',
    src: moonPracticeShape,
    texts: ['看字形：外面月亮框，里面两横。哪个是月亮的“月”字？'],
  },
  {
    id: 'moon-write-speech',
    src: moonWriteSpeech,
    texts: ['记住月亮的“月”：先写撇，再写横折钩，里面两横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'moon-write-done',
    src: moonWriteDone,
    texts: ['「月」写出来了'],
  },
  {
    id: 'moon-speak-char',
    src: moonSpeakChar,
    texts: ['请说 月。', '请说 月'],
  },
  {
    id: 'moon-speak-word',
    src: moonSpeakWord,
    texts: ['请说 月亮。', '请说 月亮'],
  },
  {
    id: 'moon-speak-sentence',
    src: moonSpeakSentence,
    texts: ['请说 弯弯的月亮。', '请说 弯弯的月亮'],
  },
  {
    id: 'moon-speak-target-sentence',
    src: moonSpeakTargetSentence,
    texts: ['弯弯的月亮。', '弯弯的月亮'],
  },
  {
    id: 'moon-result',
    src: moonResult,
    texts: ['太棒了！你已经认识了月亮的“月”字，还会读月亮啦！'],
  },
]

export default voiceClips
