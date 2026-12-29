import type { VoiceClip } from '@/audio/voice/types'

import fieldChar from './field-char.mp3'
import fieldCorrect from './field-correct.mp3'
import fieldLearnCharLi from './field-learn-char-li.mp3'
import fieldLearnCharQing from './field-learn-char-qing.mp3'
import fieldLearnCharWa from './field-learn-char-wa.mp3'
import fieldLearnCharXiao from './field-learn-char-xiao.mp3'
import fieldLearnCharZai from './field-learn-char-zai.mp3'
import fieldLearnFinal from './field-learn-final.mp3'
import fieldLearnIntro from './field-learn-intro.mp3'
import fieldLearnSentence from './field-learn-sentence.mp3'
import fieldPlayDone from './field-play-done.mp3'
import fieldPlaySpeech from './field-play-speech.mp3'
import fieldPracticeListen from './field-practice-listen.mp3'
import fieldPracticePicture from './field-practice-picture.mp3'
import fieldPracticeShape from './field-practice-shape.mp3'
import fieldResult from './field-result.mp3'
import fieldSpeakChar from './field-speak-char.mp3'
import fieldSpeakSentence from './field-speak-sentence.mp3'
import fieldSpeakTargetSentence from './field-speak-target-sentence.mp3'
import fieldSpeakWord from './field-speak-word.mp3'
import fieldWordTiandi from './field-word-tiandi.mp3'
import fieldWriteDone from './field-write-done.mp3'
import fieldWriteSpeech from './field-write-speech.mp3'

/** 小青蛙的稻田字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'field-char',
    src: fieldChar,
    texts: ['田', '田。'],
  },
  {
    id: 'field-correct',
    src: fieldCorrect,
    texts: ['答对了，这是「田」字。'],
  },
  {
    id: 'field-word-tiandi',
    src: fieldWordTiandi,
    texts: ['田地'],
  },
  {
    id: 'field-play-speech',
    src: fieldPlaySpeech,
    texts: ['稻田里有三只小害虫。点一点虫子，帮小青蛙把它们捉走吧！'],
  },
  {
    id: 'field-play-done',
    src: fieldPlayDone,
    texts: ['虫子都捉走啦！小青蛙守着绿油油的稻田，这就是田地的田。'],
  },
  {
    id: 'field-learn-intro',
    src: fieldLearnIntro,
    texts: ['看一遍「田」怎么写。田，田地的田。外面一个大口框，里面一横一竖，把田分成四小块。'],
  },
  {
    id: 'field-learn-char-xiao',
    src: fieldLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'field-learn-char-qing',
    src: fieldLearnCharQing,
    texts: ['青', '青。'],
  },
  {
    id: 'field-learn-char-wa',
    src: fieldLearnCharWa,
    texts: ['蛙', '蛙。'],
  },
  {
    id: 'field-learn-char-zai',
    src: fieldLearnCharZai,
    texts: ['在', '在。'],
  },
  {
    id: 'field-learn-char-li',
    src: fieldLearnCharLi,
    texts: ['里', '里。'],
  },
  {
    id: 'field-learn-sentence',
    src: fieldLearnSentence,
    texts: ['记住这句话：小青蛙在田里。'],
  },
  {
    id: 'field-learn-final',
    src: fieldLearnFinal,
    texts: ['里。小青蛙在田里！拼好啦！'],
  },
  {
    id: 'field-practice-listen',
    src: fieldPracticeListen,
    texts: ['听，青蛙呱呱叫。请找出「田」字。'],
  },
  {
    id: 'field-practice-picture',
    src: fieldPracticePicture,
    texts: ['一片片绿油油的稻田，长着小苗。请找出「田」字。'],
  },
  {
    id: 'field-practice-shape',
    src: fieldPracticeShape,
    texts: ['看字形：外面大口框，里面一横一竖。哪个是「田」字？'],
  },
  {
    id: 'field-write-speech',
    src: fieldWriteSpeech,
    texts: ['记住田地的“田”：先竖，再横折，里面横、竖，最后底下一横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'field-write-done',
    src: fieldWriteDone,
    texts: ['「田」写出来了'],
  },
  {
    id: 'field-speak-char',
    src: fieldSpeakChar,
    texts: ['请说 田。', '请说 田'],
  },
  {
    id: 'field-speak-word',
    src: fieldSpeakWord,
    texts: ['请说 田地。', '请说 田地'],
  },
  {
    id: 'field-speak-sentence',
    src: fieldSpeakSentence,
    texts: ['请说 小青蛙在田里。', '请说 小青蛙在田里'],
  },
  {
    id: 'field-speak-target-sentence',
    src: fieldSpeakTargetSentence,
    texts: ['小青蛙在田里。', '小青蛙在田里'],
  },
  {
    id: 'field-result',
    src: fieldResult,
    texts: ['太棒了！你已经认识了田地的田！'],
  },
]

export default voiceClips
