import type { VoiceClip } from '@/audio/voice/types'

import jadeChar from './jade-char.mp3'
import jadeCorrect from './jade-correct.mp3'
import jadeLearnCharJing from './jade-learn-char-jing.mp3'
import jadeLearnCharLiang from './jade-learn-char-liang.mp3'
import jadeLearnCharShi from './jade-learn-char-shi.mp3'
import jadeLearnFinal from './jade-learn-final.mp3'
import jadeLearnIntro from './jade-learn-intro.mp3'
import jadeLearnSentence from './jade-learn-sentence.mp3'
import jadePlayDone from './jade-play-done.mp3'
import jadePlaySpeech from './jade-play-speech.mp3'
import jadePracticeListen from './jade-practice-listen.mp3'
import jadePracticePicture from './jade-practice-picture.mp3'
import jadePracticeShape from './jade-practice-shape.mp3'
import jadeResult from './jade-result.mp3'
import jadeSpeakChar from './jade-speak-char.mp3'
import jadeSpeakSentence from './jade-speak-sentence.mp3'
import jadeSpeakTargetSentence from './jade-speak-target-sentence.mp3'
import jadeSpeakWord from './jade-speak-word.mp3'
import jadeWord from './jade-word.mp3'
import jadeWriteDone from './jade-write-done.mp3'
import jadeWriteSpeech from './jade-write-speech.mp3'

/** 玉石字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'jade-char',
    src: jadeChar,
    texts: ['玉', '玉。'],
  },
  {
    id: 'jade-correct',
    src: jadeCorrect,
    texts: ['答对了，这是「玉」字。'],
  },
  {
    id: 'jade-word',
    src: jadeWord,
    texts: ['玉石'],
  },
  {
    id: 'jade-play-speech',
    src: jadePlaySpeech,
    texts: ['看一看：三块蒙着灰尘的小石头，点一点把它们磨亮，就变成温润的玉石啦。'],
  },
  {
    id: 'jade-play-done',
    src: jadePlayDone,
    texts: ['三块玉石都磨亮啦！它们都是玉石的玉。'],
  },
  {
    id: 'jade-learn-intro',
    src: jadeLearnIntro,
    texts: ['看一遍「玉」怎么写。玉，玉石的玉。三横一竖，最后加一点。'],
  },
  {
    id: 'jade-learn-char-shi',
    src: jadeLearnCharShi,
    texts: ['石', '石。'],
  },
  {
    id: 'jade-learn-char-liang',
    src: jadeLearnCharLiang,
    texts: ['亮', '亮。'],
  },
  {
    id: 'jade-learn-char-jing',
    src: jadeLearnCharJing,
    texts: ['晶', '晶。'],
  },
  {
    id: 'jade-learn-sentence',
    src: jadeLearnSentence,
    texts: ['记住这句话：玉石亮晶晶。'],
  },
  {
    id: 'jade-learn-final',
    src: jadeLearnFinal,
    texts: ['晶。玉石亮晶晶！拼好啦！'],
  },
  {
    id: 'jade-practice-listen',
    src: jadePracticeListen,
    texts: ['听一听：玉石的“玉”字。请把它找出来。'],
  },
  {
    id: 'jade-practice-picture',
    src: jadePracticePicture,
    texts: ['这是玉石。请找出玉石的“玉”字。'],
  },
  {
    id: 'jade-practice-shape',
    src: jadePracticeShape,
    texts: ['看字形：前面是“王”，最后加一点“丶”。哪个是玉石的“玉”字？'],
  },
  {
    id: 'jade-write-speech',
    src: jadeWriteSpeech,
    texts: ['记住玉石的“玉”：三横一竖，最后加一点。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'jade-write-done',
    src: jadeWriteDone,
    texts: ['「玉」写出来了'],
  },
  {
    id: 'jade-speak-char',
    src: jadeSpeakChar,
    texts: ['请说 玉。', '请说 玉'],
  },
  {
    id: 'jade-speak-word',
    src: jadeSpeakWord,
    texts: ['请说 玉石。', '请说 玉石'],
  },
  {
    id: 'jade-speak-sentence',
    src: jadeSpeakSentence,
    texts: ['请说 玉石亮晶晶。', '请说 玉石亮晶晶'],
  },
  {
    id: 'jade-speak-target-sentence',
    src: jadeSpeakTargetSentence,
    texts: ['玉石亮晶晶。', '玉石亮晶晶'],
  },
  {
    id: 'jade-result',
    src: jadeResult,
    texts: ['太棒了！你已经认识了玉石的“玉”字，还会读玉石啦！'],
  },
]

export default voiceClips
