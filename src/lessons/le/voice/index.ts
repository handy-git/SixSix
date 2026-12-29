import type { VoiceClip } from '@/audio/voice/types'

import leChar from './le-char.mp3'
import leCorrect from './le-correct.mp3'
import leLearnCharEr from './le-learn-char-er.mp3'
import leLearnCharHua from './le-learn-char-hua.mp3'
import leLearnCharKai from './le-learn-char-kai.mp3'
import leLearnFinal from './le-learn-final.mp3'
import leLearnIntro from './le-learn-intro.mp3'
import leLearnSentence from './le-learn-sentence.mp3'
import lePlayDone from './le-play-done.mp3'
import lePlaySpeech from './le-play-speech.mp3'
import lePracticeListen from './le-practice-listen.mp3'
import lePracticePicture from './le-practice-picture.mp3'
import lePracticeShape from './le-practice-shape.mp3'
import leResult from './le-result.mp3'
import leSpeakChar from './le-speak-char.mp3'
import leSpeakSentence from './le-speak-sentence.mp3'
import leSpeakTargetSentence from './le-speak-target-sentence.mp3'
import leSpeakWord from './le-speak-word.mp3'
import leWordHao from './le-word-hao.mp3'
import leWriteDone from './le-write-done.mp3'
import leWriteSpeech from './le-write-speech.mp3'

/** 了字包的全部预生成语音（了读轻声 le） */
const voiceClips: VoiceClip[] = [
  {
    id: 'le-char',
    src: leChar,
    texts: ['了', '了。'],
  },
  {
    id: 'le-play-speech',
    src: lePlaySpeech,
    texts: ['小院子里有三件小事还没做完呢！点一点小图标，把它们一件一件做完吧。'],
  },
  {
    id: 'le-play-done',
    src: lePlayDone,
    texts: ['小事都做完啦！这就是“好了”的“了”。'],
  },
  {
    id: 'le-learn-intro',
    src: leLearnIntro,
    texts: ['看一遍「了」怎么写。了，好了的了。先写横撇，再写竖钩，一笔一笔把事情做完。'],
  },
  {
    id: 'le-learn-char-hua',
    src: leLearnCharHua,
    texts: ['花', '花。'],
  },
  {
    id: 'le-learn-char-er',
    src: leLearnCharEr,
    texts: ['儿', '儿。'],
  },
  {
    id: 'le-learn-char-kai',
    src: leLearnCharKai,
    texts: ['开', '开。'],
  },
  {
    id: 'le-learn-sentence',
    src: leLearnSentence,
    texts: ['记住这句话：花儿开了。'],
  },
  {
    id: 'le-learn-final',
    src: leLearnFinal,
    texts: ['了。花儿开了！拼好啦！'],
  },
  {
    id: 'le-practice-listen',
    src: lePracticeListen,
    texts: ['听一听：好了的“了”字。请把它找出来。'],
  },
  {
    id: 'le-practice-picture',
    src: lePracticePicture,
    texts: ['花儿开啦。请找出“了”字。'],
  },
  {
    id: 'le-practice-shape',
    src: lePracticeShape,
    texts: ['看字形：横撇带头，竖钩跟上。哪个是“了”字？'],
  },
  {
    id: 'le-correct',
    src: leCorrect,
    texts: ['答对了，这是「了」字。'],
  },
  {
    id: 'le-write-speech',
    src: leWriteSpeech,
    texts: ['记住好了的“了”：先写横撇，再写竖钩。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'le-write-done',
    src: leWriteDone,
    texts: ['「了」写出来了'],
  },
  {
    id: 'le-speak-char',
    src: leSpeakChar,
    texts: ['请说 了。', '请说 了'],
  },
  {
    id: 'le-speak-word',
    src: leSpeakWord,
    texts: ['请说 好了。', '请说 好了'],
  },
  {
    id: 'le-word-hao',
    src: leWordHao,
    texts: ['好了'],
  },
  {
    id: 'le-speak-sentence',
    src: leSpeakSentence,
    texts: ['请说 花儿开了。', '请说 花儿开了'],
  },
  {
    id: 'le-speak-target-sentence',
    src: leSpeakTargetSentence,
    texts: ['花儿开了。', '花儿开了'],
  },
  {
    id: 'le-result',
    src: leResult,
    texts: ['太棒了！你已经认识好了的“了”字，还会说好了啦！'],
  },
]

export default voiceClips
