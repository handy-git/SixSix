import type { VoiceClip } from '@/audio/voice/types'

import erChar from './er-char.mp3'
import erCorrect from './er-correct.mp3'
import erLearnCharJie from './er-learn-char-jie.mp3'
import erLearnCharKuai from './er-learn-char-kuai.mp3'
import erLearnCharLe from './er-learn-char-le.mp3'
import erLearnCharTong from './er-learn-char-tong.mp3'
import erLearnCharZhen from './er-learn-char-zhen.mp3'
import erLearnFinal from './er-learn-final.mp3'
import erLearnIntro from './er-learn-intro.mp3'
import erLearnSentence from './er-learn-sentence.mp3'
import erPlayDone from './er-play-done.mp3'
import erPlaySpeech from './er-play-speech.mp3'
import erPracticeListen from './er-practice-listen.mp3'
import erPracticePicture from './er-practice-picture.mp3'
import erPracticeShape from './er-practice-shape.mp3'
import erResult from './er-result.mp3'
import erSpeakChar from './er-speak-char.mp3'
import erSpeakSentence from './er-speak-sentence.mp3'
import erSpeakTargetSentence from './er-speak-target-sentence.mp3'
import erSpeakWord from './er-speak-word.mp3'
import erWordTong from './er-word-tong.mp3'
import erWriteDone from './er-write-done.mp3'
import erWriteSpeech from './er-write-speech.mp3'

/** 儿字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'er-char',
    src: erChar,
    texts: ['儿', '儿。'],
  },
  {
    id: 'er-correct',
    src: erCorrect,
    texts: ['答对了，这是「儿」字。'],
  },
  {
    id: 'er-word-tong',
    src: erWordTong,
    texts: ['儿童'],
  },
  {
    id: 'er-play-speech',
    src: erPlaySpeech,
    texts: ['儿童节到啦，小朋友们真开心！点一点小彩旗，跟着读一遍“儿”。'],
  },
  {
    id: 'er-play-done',
    src: erPlayDone,
    texts: ['彩旗都飘起来啦！这就是儿童的“儿”。'],
  },
  {
    id: 'er-learn-intro',
    src: erLearnIntro,
    texts: ['看一遍「儿」怎么写。儿，儿童的儿。先写一撇，再写竖弯钩。'],
  },
  {
    id: 'er-learn-char-tong',
    src: erLearnCharTong,
    texts: ['童', '童。'],
  },
  {
    id: 'er-learn-char-jie',
    src: erLearnCharJie,
    texts: ['节', '节。'],
  },
  {
    id: 'er-learn-char-zhen',
    src: erLearnCharZhen,
    texts: ['真', '真。'],
  },
  {
    id: 'er-learn-char-kuai',
    src: erLearnCharKuai,
    texts: ['快', '快。'],
  },
  {
    id: 'er-learn-char-le',
    src: erLearnCharLe,
    texts: ['乐', '乐。'],
  },
  {
    id: 'er-learn-sentence',
    src: erLearnSentence,
    texts: ['记住这句话：儿童节真快乐。'],
  },
  {
    id: 'er-learn-final',
    src: erLearnFinal,
    texts: ['乐。儿童节真快乐！拼好啦！'],
  },
  {
    id: 'er-practice-listen',
    src: erPracticeListen,
    texts: ['听一听：儿童的“儿”字。请把它找出来。'],
  },
  {
    id: 'er-practice-picture',
    src: erPracticePicture,
    texts: ['这是快乐的小朋友。请找出儿童的“儿”字。'],
  },
  {
    id: 'er-practice-shape',
    src: erPracticeShape,
    texts: ['看字形：左边一撇，右边竖弯钩。哪个是“儿”字？'],
  },
  {
    id: 'er-write-speech',
    src: erWriteSpeech,
    texts: ['记住儿童的“儿”：先写一撇，再写竖弯钩。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'er-write-done',
    src: erWriteDone,
    texts: ['「儿」写出来了'],
  },
  {
    id: 'er-speak-char',
    src: erSpeakChar,
    texts: ['请说 儿。', '请说 儿'],
  },
  {
    id: 'er-speak-word',
    src: erSpeakWord,
    texts: ['请说 儿童。', '请说 儿童'],
  },
  {
    id: 'er-speak-sentence',
    src: erSpeakSentence,
    texts: ['请说 儿童节真快乐。', '请说 儿童节真快乐'],
  },
  {
    id: 'er-speak-target-sentence',
    src: erSpeakTargetSentence,
    texts: ['儿童节真快乐。', '儿童节真快乐'],
  },
  {
    id: 'er-result',
    src: erResult,
    texts: ['太棒了！你已经认识了儿童的“儿”字，还会读儿童啦！'],
  },
]

export default voiceClips
