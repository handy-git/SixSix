import type { VoiceClip } from '@/audio/voice/types'

import twoChar from './two-char.mp3'
import twoCorrect from './two-correct.mp3'
import twoLearnCharDeng from './two-learn-char-deng.mp3'
import twoLearnCharJia from './two-learn-char-jia.mp3'
import twoLearnCharYi from './two-learn-char-yi.mp3'
import twoLearnCharYu from './two-learn-char-yu.mp3'
import twoLearnFinal from './two-learn-final.mp3'
import twoLearnIntro from './two-learn-intro.mp3'
import twoLearnSentence from './two-learn-sentence.mp3'
import twoPlayDone from './two-play-done.mp3'
import twoPlaySpeech from './two-play-speech.mp3'
import twoPracticeListen from './two-practice-listen.mp3'
import twoPracticePicture from './two-practice-picture.mp3'
import twoPracticeShape from './two-practice-shape.mp3'
import twoResult from './two-result.mp3'
import twoSpeakChar from './two-speak-char.mp3'
import twoSpeakSentence from './two-speak-sentence.mp3'
import twoSpeakTargetSentence from './two-speak-target-sentence.mp3'
import twoSpeakWord from './two-speak-word.mp3'
import twoWordEryue from './two-word-eryue.mp3'
import twoWriteDone from './two-write-done.mp3'
import twoWriteSpeech from './two-write-speech.mp3'

/** 二字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'two-char',
    src: twoChar,
    texts: ['二', '二。'],
  },
  {
    id: 'two-correct',
    src: twoCorrect,
    texts: ['答对了，这是「二」字。'],
  },
  {
    id: 'two-word-eryue',
    src: twoWordEryue,
    texts: ['二月'],
  },
  {
    id: 'two-play-speech',
    src: twoPlaySpeech,
    texts: ['小兔子肚子饿啦。这里有两根胡萝卜，一根一根送给小兔吧！'],
  },
  {
    id: 'two-play-done',
    src: twoPlayDone,
    texts: ['两根胡萝卜都送给小兔啦！这就是一二的二。'],
  },
  {
    id: 'two-learn-intro',
    src: twoLearnIntro,
    texts: ['看一遍「二」怎么写。二，一二的二。上面短横，下面长横，两横排整齐。'],
  },
  {
    id: 'two-learn-char-yi',
    src: twoLearnCharYi,
    texts: ['一', '一。'],
  },
  {
    id: 'two-learn-char-jia',
    src: twoLearnCharJia,
    texts: ['加', '加。'],
  },
  {
    id: 'two-learn-char-deng',
    src: twoLearnCharDeng,
    texts: ['等', '等。'],
  },
  {
    id: 'two-learn-char-yu',
    src: twoLearnCharYu,
    texts: ['于', '于。'],
  },
  {
    id: 'two-learn-sentence',
    src: twoLearnSentence,
    texts: ['记住这句话：一加一等于二。'],
  },
  {
    id: 'two-learn-final',
    src: twoLearnFinal,
    texts: ['二。一加一等于二！拼好啦！'],
  },
  {
    id: 'two-practice-listen',
    src: twoPracticeListen,
    texts: ['听，小兔数了两声。请找出「二」字。'],
  },
  {
    id: 'two-practice-picture',
    src: twoPracticePicture,
    texts: ['木盘里有两根胡萝卜。请找出「二」字。'],
  },
  {
    id: 'two-practice-shape',
    src: twoPracticeShape,
    texts: ['看字形：上面短横，下面长横。哪个是「二」字？'],
  },
  {
    id: 'two-write-speech',
    src: twoWriteSpeech,
    texts: ['记住一二的“二”：先写上面的短横，再写下面的长横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'two-write-done',
    src: twoWriteDone,
    texts: ['「二」写出来了'],
  },
  {
    id: 'two-speak-char',
    src: twoSpeakChar,
    texts: ['请说 二。', '请说 二'],
  },
  {
    id: 'two-speak-word',
    src: twoSpeakWord,
    texts: ['请说 二月。', '请说 二月'],
  },
  {
    id: 'two-speak-sentence',
    src: twoSpeakSentence,
    texts: ['请说 一加一等于二。', '请说 一加一等于二'],
  },
  {
    id: 'two-speak-target-sentence',
    src: twoSpeakTargetSentence,
    texts: ['一加一等于二。', '一加一等于二'],
  },
  {
    id: 'two-result',
    src: twoResult,
    texts: ['太棒了！你已经认识了二！'],
  },
]

export default voiceClips
