import type { VoiceClip } from '@/audio/voice/types'

import zaiChar from './zai-char.mp3'
import zaiCorrect from './zai-correct.mp3'
import zaiLearnCharCao from './zai-learn-char-cao.mp3'
import zaiLearnCharDi from './zai-learn-char-di.mp3'
import zaiLearnCharShang from './zai-learn-char-shang.mp3'
import zaiLearnCharTu from './zai-learn-char-tu.mp3'
import zaiLearnCharXiao from './zai-learn-char-xiao.mp3'
import zaiLearnFinal from './zai-learn-final.mp3'
import zaiLearnIntro from './zai-learn-intro.mp3'
import zaiLearnSentence from './zai-learn-sentence.mp3'
import zaiPlayDone from './zai-play-done.mp3'
import zaiPlaySpeech from './zai-play-speech.mp3'
import zaiPracticeListen from './zai-practice-listen.mp3'
import zaiPracticePicture from './zai-practice-picture.mp3'
import zaiPracticeShape from './zai-practice-shape.mp3'
import zaiResult from './zai-result.mp3'
import zaiSpeakChar from './zai-speak-char.mp3'
import zaiSpeakSentence from './zai-speak-sentence.mp3'
import zaiSpeakTargetSentence from './zai-speak-target-sentence.mp3'
import zaiSpeakWord from './zai-speak-word.mp3'
import zaiWordXianzai from './zai-word-xianzai.mp3'
import zaiWriteDone from './zai-write-done.mp3'
import zaiWriteSpeech from './zai-write-speech.mp3'

/** 在字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'zai-char',
    src: zaiChar,
    texts: ['在', '在。'],
  },
  {
    id: 'zai-play-speech',
    src: zaiPlaySpeech,
    texts: ['小动物们出来玩啦！点一点小动物，送它到自己在的地方吧。'],
  },
  {
    id: 'zai-play-done',
    src: zaiPlayDone,
    texts: ['小动物都在自己的地方啦！这就是“在”在哪里的“在”。'],
  },
  {
    id: 'zai-learn-intro',
    src: zaiLearnIntro,
    texts: ['看一遍「在」怎么写。在，在哪里的在。先写横和撇，再写一竖，接着横、竖、横，土字旁稳稳在下面。'],
  },
  {
    id: 'zai-learn-char-xiao',
    src: zaiLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'zai-learn-char-tu',
    src: zaiLearnCharTu,
    texts: ['兔', '兔。'],
  },
  {
    id: 'zai-learn-char-cao',
    src: zaiLearnCharCao,
    texts: ['草', '草。'],
  },
  {
    id: 'zai-learn-char-di',
    src: zaiLearnCharDi,
    texts: ['地', '地。'],
  },
  {
    id: 'zai-learn-char-shang',
    src: zaiLearnCharShang,
    texts: ['上', '上。'],
  },
  {
    id: 'zai-learn-sentence',
    src: zaiLearnSentence,
    texts: ['记住这句话：小兔在草地上。'],
  },
  {
    id: 'zai-learn-final',
    src: zaiLearnFinal,
    texts: ['上。小兔在草地上！拼好啦！'],
  },
  {
    id: 'zai-word-xianzai',
    src: zaiWordXianzai,
    texts: ['现在'],
  },
  {
    id: 'zai-practice-listen',
    src: zaiPracticeListen,
    texts: ['听一听：在哪里的“在”字。请把它找出来。'],
  },
  {
    id: 'zai-practice-picture',
    src: zaiPracticePicture,
    texts: ['小兔在草地上玩。请找出“在”字。'],
  },
  {
    id: 'zai-practice-shape',
    src: zaiPracticeShape,
    texts: ['看字形：上面横撇头，下面土字旁。哪个是“在”字？'],
  },
  {
    id: 'zai-correct',
    src: zaiCorrect,
    texts: ['答对了，这是「在」字。'],
  },
  {
    id: 'zai-write-speech',
    src: zaiWriteSpeech,
    texts: ['记住在哪里的“在”：先写横、撇，再写一竖，接着横、竖、横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'zai-write-done',
    src: zaiWriteDone,
    texts: ['「在」写出来了'],
  },
  {
    id: 'zai-speak-char',
    src: zaiSpeakChar,
    texts: ['请说 在。', '请说 在'],
  },
  {
    id: 'zai-speak-word',
    src: zaiSpeakWord,
    texts: ['请说 现在。', '请说 现在'],
  },
  {
    id: 'zai-speak-sentence',
    src: zaiSpeakSentence,
    texts: ['请说 小兔在草地上。', '请说 小兔在草地上'],
  },
  {
    id: 'zai-speak-target-sentence',
    src: zaiSpeakTargetSentence,
    texts: ['小兔在草地上。', '小兔在草地上'],
  },
  {
    id: 'zai-result',
    src: zaiResult,
    texts: ['太棒了！你已经认识在哪里的“在”字，还会说现在啦！'],
  },
]

export default voiceClips
