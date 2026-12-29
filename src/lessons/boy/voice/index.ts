import type { VoiceClip } from '@/audio/voice/types'

import boyChar from './boy-char.mp3'
import boyCorrect from './boy-correct.mp3'
import boyLearnCharHai from './boy-learn-char-hai.mp3'
import boyLearnCharPai from './boy-learn-char-pai.mp3'
import boyLearnCharPi from './boy-learn-char-pi.mp3'
import boyLearnCharQiu from './boy-learn-char-qiu.mp3'
import boyLearnCharZai from './boy-learn-char-zai.mp3'
import boyLearnFinal from './boy-learn-final.mp3'
import boyLearnIntro from './boy-learn-intro.mp3'
import boyLearnSentence from './boy-learn-sentence.mp3'
import boyPlayDone from './boy-play-done.mp3'
import boyPlaySpeech from './boy-play-speech.mp3'
import boyPracticeListen from './boy-practice-listen.mp3'
import boyPracticePicture from './boy-practice-picture.mp3'
import boyPracticeShape from './boy-practice-shape.mp3'
import boyResult from './boy-result.mp3'
import boySpeakChar from './boy-speak-char.mp3'
import boySpeakSentence from './boy-speak-sentence.mp3'
import boySpeakTargetSentence from './boy-speak-target-sentence.mp3'
import boySpeakWord from './boy-speak-word.mp3'
import boyWordNanhai from './boy-word-nanhai.mp3'
import boyWriteDone from './boy-write-done.mp3'
import boyWriteSpeech from './boy-write-speech.mp3'

/** 「男」字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'boy-char',
    src: boyChar,
    texts: ['男', '男。'],
  },
  {
    id: 'boy-correct',
    src: boyCorrect,
    texts: ['答对了，这是「男」字。'],
  },
  {
    id: 'boy-word-nanhai',
    src: boyWordNanhai,
    texts: ['男孩'],
  },
  {
    id: 'boy-play-speech',
    src: boyPlaySpeech,
    texts: ['小弟弟来拍皮球啦！点一点旁边的小皮球，弹到他手里，跟着读一遍“男”。'],
  },
  {
    id: 'boy-play-done',
    src: boyPlayDone,
    texts: ['三个皮球都拍到啦！这就是男孩的“男”。'],
  },
  {
    id: 'boy-learn-intro',
    src: boyLearnIntro,
    texts: ['看一遍「男」怎么写。男，男孩的男。上面是田，下面是力。'],
  },
  {
    id: 'boy-learn-char-hai',
    src: boyLearnCharHai,
    texts: ['孩', '孩。'],
  },
  {
    id: 'boy-learn-char-zai',
    src: boyLearnCharZai,
    texts: ['在', '在。'],
  },
  {
    id: 'boy-learn-char-pai',
    src: boyLearnCharPai,
    texts: ['拍', '拍。'],
  },
  {
    id: 'boy-learn-char-pi',
    src: boyLearnCharPi,
    texts: ['皮', '皮。'],
  },
  {
    id: 'boy-learn-char-qiu',
    src: boyLearnCharQiu,
    texts: ['球', '球。'],
  },
  {
    id: 'boy-learn-sentence',
    src: boyLearnSentence,
    texts: ['记住这句话：男孩在拍皮球。'],
  },
  {
    id: 'boy-learn-final',
    src: boyLearnFinal,
    texts: ['球。男孩在拍皮球！拼好啦！'],
  },
  {
    id: 'boy-practice-listen',
    src: boyPracticeListen,
    texts: ['听一听：男孩的“男”字。请把它找出来。'],
  },
  {
    id: 'boy-practice-picture',
    src: boyPracticePicture,
    texts: ['这是一个小男孩。请找出男孩的“男”字。'],
  },
  {
    id: 'boy-practice-shape',
    src: boyPracticeShape,
    texts: ['看字形：上面是“田”，下面是“力”。哪个是男孩的“男”字？'],
  },
  {
    id: 'boy-write-speech',
    src: boyWriteSpeech,
    texts: ['记住男孩的“男”：上面是田，下面是力。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'boy-write-done',
    src: boyWriteDone,
    texts: ['「男」写出来了'],
  },
  {
    id: 'boy-speak-char',
    src: boySpeakChar,
    texts: ['请说 男。', '请说 男'],
  },
  {
    id: 'boy-speak-word',
    src: boySpeakWord,
    texts: ['请说 男孩。', '请说 男孩'],
  },
  {
    id: 'boy-speak-sentence',
    src: boySpeakSentence,
    texts: ['请说 男孩在拍皮球。', '请说 男孩在拍皮球'],
  },
  {
    id: 'boy-speak-target-sentence',
    src: boySpeakTargetSentence,
    texts: ['男孩在拍皮球。', '男孩在拍皮球'],
  },
  {
    id: 'boy-result',
    src: boyResult,
    texts: ['太棒了！你已经认识了男孩的“男”字，还会读男孩啦！'],
  },
]

export default voiceClips
