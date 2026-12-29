import type { VoiceClip } from '@/audio/voice/types'

import flashChar from './flash-char.mp3'
import flashCorrect from './flash-correct.mp3'
import flashLearnCharDian from './flash-learn-char-dian.mp3'
import flashLearnCharJing from './flash-learn-char-jing.mp3'
import flashLearnCharLiang from './flash-learn-char-liang.mp3'
import flashLearnFinal from './flash-learn-final.mp3'
import flashLearnIntro from './flash-learn-intro.mp3'
import flashLearnSentence from './flash-learn-sentence.mp3'
import flashPlayDone from './flash-play-done.mp3'
import flashPlaySpeech from './flash-play-speech.mp3'
import flashPracticeListen from './flash-practice-listen.mp3'
import flashPracticePicture from './flash-practice-picture.mp3'
import flashPracticeShape from './flash-practice-shape.mp3'
import flashResult from './flash-result.mp3'
import flashSpeakChar from './flash-speak-char.mp3'
import flashSpeakSentence from './flash-speak-sentence.mp3'
import flashSpeakTargetSentence from './flash-speak-target-sentence.mp3'
import flashSpeakWord from './flash-speak-word.mp3'
import flashWordShandian from './flash-word-shandian.mp3'
import flashWriteDone from './flash-write-done.mp3'
import flashWriteSpeech from './flash-write-speech.mp3'

/** 闪字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'flash-char',
    src: flashChar,
    texts: ['闪', '闪。'],
  },
  {
    id: 'flash-play-speech',
    src: flashPlaySpeech,
    texts: ['天黑啦，云里藏着几道小闪电！点一点把它们点亮，跟着读一遍“闪”。'],
  },
  {
    id: 'flash-play-done',
    src: flashPlayDone,
    texts: ['闪电亮起来啦！这就是闪光的“闪”。'],
  },
  {
    id: 'flash-learn-intro',
    src: flashLearnIntro,
    texts: ['看一遍「闪」怎么写。闪，闪电的闪。先写门字框：一点，一竖，再写横折钩；门里躲着一个人，先写撇，再写点，人在门里一闪就看不见啦。'],
  },
  {
    id: 'flash-learn-char-dian',
    src: flashLearnCharDian,
    texts: ['电', '电。'],
  },
  {
    id: 'flash-learn-char-liang',
    src: flashLearnCharLiang,
    texts: ['亮', '亮。'],
  },
  {
    id: 'flash-learn-char-jing',
    src: flashLearnCharJing,
    texts: ['晶', '晶。'],
  },
  {
    id: 'flash-learn-sentence',
    src: flashLearnSentence,
    texts: ['记住这句话：闪电亮晶晶。'],
  },
  {
    id: 'flash-learn-final',
    src: flashLearnFinal,
    texts: ['晶。闪电亮晶晶！拼好啦！'],
  },
  {
    id: 'flash-word-shandian',
    src: flashWordShandian,
    texts: ['闪电'],
  },
  {
    id: 'flash-practice-listen',
    src: flashPracticeListen,
    texts: ['听一听：闪电的“闪”字。请把它找出来。'],
  },
  {
    id: 'flash-practice-picture',
    src: flashPracticePicture,
    texts: ['这是夜空中劈下来的闪电。请找出“闪”字。'],
  },
  {
    id: 'flash-practice-shape',
    src: flashPracticeShape,
    texts: ['看字形：门字框里藏着一个人。哪个是“闪”字？'],
  },
  {
    id: 'flash-correct',
    src: flashCorrect,
    texts: ['答对了，这是「闪」字。'],
  },
  {
    id: 'flash-write-speech',
    src: flashWriteSpeech,
    texts: ['记住闪电的“闪”：先写门字框，一点，一竖，再写横折钩；门里面写一个人，先撇后点。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'flash-write-done',
    src: flashWriteDone,
    texts: ['「闪」写出来了'],
  },
  {
    id: 'flash-speak-char',
    src: flashSpeakChar,
    texts: ['请说 闪。', '请说 闪'],
  },
  {
    id: 'flash-speak-word',
    src: flashSpeakWord,
    texts: ['请说 闪电。', '请说 闪电'],
  },
  {
    id: 'flash-speak-sentence',
    src: flashSpeakSentence,
    texts: ['请说 闪电亮晶晶。', '请说 闪电亮晶晶'],
  },
  {
    id: 'flash-speak-target-sentence',
    src: flashSpeakTargetSentence,
    texts: ['闪电亮晶晶。', '闪电亮晶晶'],
  },
  {
    id: 'flash-result',
    src: flashResult,
    texts: ['太棒了！你已经认识闪电的“闪”字，还会读闪电啦！'],
  },
]

export default voiceClips
