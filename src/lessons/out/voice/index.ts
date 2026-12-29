import type { VoiceClip } from '@/audio/voice/types'

import outChar from './out-char.mp3'
import outCorrect from './out-correct.mp3'
import outLearnCharLai from './out-learn-char-lai.mp3'
import outLearnCharLa from './out-learn-char-la.mp3'
import outLearnCharTai from './out-learn-char-tai.mp3'
import outLearnCharYang from './out-learn-char-yang.mp3'
import outLearnFinal from './out-learn-final.mp3'
import outLearnIntro from './out-learn-intro.mp3'
import outLearnSentence from './out-learn-sentence.mp3'
import outPlayDone from './out-play-done.mp3'
import outPlaySpeech from './out-play-speech.mp3'
import outPracticeListen from './out-practice-listen.mp3'
import outPracticePicture from './out-practice-picture.mp3'
import outPracticeShape from './out-practice-shape.mp3'
import outResult from './out-result.mp3'
import outSpeakChar from './out-speak-char.mp3'
import outSpeakSentence from './out-speak-sentence.mp3'
import outSpeakTargetSentence from './out-speak-target-sentence.mp3'
import outSpeakWord from './out-speak-word.mp3'
import outWordChulai from './out-word-chulai.mp3'
import outWriteDone from './out-write-done.mp3'
import outWriteSpeech from './out-write-speech.mp3'

/** 太阳出来啦字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'out-char',
    src: outChar,
    texts: ['出', '出。'],
  },
  {
    id: 'out-correct',
    src: outCorrect,
    texts: ['答对了，这是「出」字。'],
  },
  {
    id: 'out-word-chulai',
    src: outWordChulai,
    texts: ['出来'],
  },
  {
    id: 'out-play-speech',
    src: outPlaySpeech,
    texts: ['太阳要出来啦，山坡后面躲着三只小动物。点一点，叫它们走出来一起玩吧！'],
  },
  {
    id: 'out-play-done',
    src: outPlayDone,
    texts: ['小动物都出来啦！太阳也钻出来了，这就是出来的出。'],
  },
  {
    id: 'out-learn-intro',
    src: outLearnIntro,
    texts: ['看一遍「出」怎么写。出，出来的出。两座小山叠在一起，一竖一竖把它们连起来。'],
  },
  {
    id: 'out-learn-char-tai',
    src: outLearnCharTai,
    texts: ['太', '太。'],
  },
  {
    id: 'out-learn-char-yang',
    src: outLearnCharYang,
    texts: ['阳', '阳。'],
  },
  {
    id: 'out-learn-char-lai',
    src: outLearnCharLai,
    texts: ['来', '来。'],
  },
  {
    id: 'out-learn-char-la',
    src: outLearnCharLa,
    texts: ['啦', '啦。'],
  },
  {
    id: 'out-learn-sentence',
    src: outLearnSentence,
    texts: ['记住这句话：太阳出来啦。'],
  },
  {
    id: 'out-learn-final',
    src: outLearnFinal,
    texts: ['啦。太阳出来啦！拼好啦！'],
  },
  {
    id: 'out-practice-listen',
    src: outPracticeListen,
    texts: ['听一听：出来的“出”字。请把它找出来。'],
  },
  {
    id: 'out-practice-picture',
    src: outPracticePicture,
    texts: ['太阳从山后面钻出来啦。请找出“出”字。'],
  },
  {
    id: 'out-practice-shape',
    src: outPracticeShape,
    texts: ['看字形：两座小山叠在一起。哪个是“出”字？'],
  },
  {
    id: 'out-write-speech',
    src: outWriteSpeech,
    texts: ['记住出来的“出”：先写上面的竖折和竖，再写下面的竖折和竖，最后一竖串起来。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'out-write-done',
    src: outWriteDone,
    texts: ['「出」写出来了'],
  },
  {
    id: 'out-speak-char',
    src: outSpeakChar,
    texts: ['请说 出。', '请说 出'],
  },
  {
    id: 'out-speak-word',
    src: outSpeakWord,
    texts: ['请说 出来。', '请说 出来'],
  },
  {
    id: 'out-speak-sentence',
    src: outSpeakSentence,
    texts: ['请说 太阳出来啦。', '请说 太阳出来啦'],
  },
  {
    id: 'out-speak-target-sentence',
    src: outSpeakTargetSentence,
    texts: ['太阳出来啦。', '太阳出来啦'],
  },
  {
    id: 'out-result',
    src: outResult,
    texts: ['太棒了！你已经认识出来的“出”字，还会读出来啦！'],
  },
]

export default voiceClips
