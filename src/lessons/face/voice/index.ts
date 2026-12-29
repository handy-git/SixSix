import type { VoiceClip } from '@/audio/voice/types'

import faceChar from './face-char.mp3'
import faceCorrect from './face-correct.mp3'
import faceLearnCharBao from './face-learn-char-bao.mp3'
import faceLearnCharDe from './face-learn-char-de.mp3'
import faceLearnCharXiang from './face-learn-char-xiang.mp3'
import faceLearnFinal from './face-learn-final.mp3'
import faceLearnIntro from './face-learn-intro.mp3'
import faceLearnSentence from './face-learn-sentence.mp3'
import facePlayDone from './face-play-done.mp3'
import facePlaySpeech from './face-play-speech.mp3'
import facePracticeListen from './face-practice-listen.mp3'
import facePracticePicture from './face-practice-picture.mp3'
import facePracticeShape from './face-practice-shape.mp3'
import faceResult from './face-result.mp3'
import faceSpeakChar from './face-speak-char.mp3'
import faceSpeakSentence from './face-speak-sentence.mp3'
import faceSpeakTargetSentence from './face-speak-target-sentence.mp3'
import faceSpeakWord from './face-speak-word.mp3'
import faceWordMianbao from './face-word-mianbao.mp3'
import faceWriteDone from './face-write-done.mp3'
import faceWriteSpeech from './face-write-speech.mp3'

/** 「面」字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'face-char',
    src: faceChar,
    texts: ['面', '面。'],
  },
  {
    id: 'face-correct',
    src: faceCorrect,
    texts: ['答对了，这是「面」字。'],
  },
  {
    id: 'face-word-mianbao',
    src: faceWordMianbao,
    texts: ['面包'],
  },
  {
    id: 'face-play-speech',
    src: facePlaySpeech,
    texts: ['香香的面包要出炉啦！点一点散在外面的小面团，把它摆到烤盘上，跟着读一遍“面”。'],
  },
  {
    id: 'face-play-done',
    src: facePlayDone,
    texts: ['三个小面团都烤成面包啦！这就是面包的“面”。'],
  },
  {
    id: 'face-learn-intro',
    src: faceLearnIntro,
    texts: ['看一遍「面」怎么写。面，面包的面。外面是一横一撇，里面是“而”，下面三横稳稳托住。'],
  },
  {
    id: 'face-learn-char-xiang',
    src: faceLearnCharXiang,
    texts: ['香', '香。'],
  },
  {
    id: 'face-learn-char-de',
    src: faceLearnCharDe,
    texts: ['的', '的。'],
  },
  {
    id: 'face-learn-char-bao',
    src: faceLearnCharBao,
    texts: ['包', '包。'],
  },
  {
    id: 'face-learn-sentence',
    src: faceLearnSentence,
    texts: ['记住这句话：香香的面包。'],
  },
  {
    id: 'face-learn-final',
    src: faceLearnFinal,
    texts: ['包。香香的面包！拼好啦！'],
  },
  {
    id: 'face-practice-listen',
    src: facePracticeListen,
    texts: ['听一听：面包的“面”字。请把它找出来。'],
  },
  {
    id: 'face-practice-picture',
    src: facePracticePicture,
    texts: ['这是香香软软的小面包。请找出面包的“面”字。'],
  },
  {
    id: 'face-practice-shape',
    src: facePracticeShape,
    texts: ['看字形：外面是“厂”，里面是“而”。哪个是面包的“面”字？'],
  },
  {
    id: 'face-write-speech',
    src: faceWriteSpeech,
    texts: ['记住面包的“面”：先写一横，再写一撇；里面两竖两横，最后三横托住。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'face-write-done',
    src: faceWriteDone,
    texts: ['「面」写出来了'],
  },
  {
    id: 'face-speak-char',
    src: faceSpeakChar,
    texts: ['请说 面。', '请说 面'],
  },
  {
    id: 'face-speak-word',
    src: faceSpeakWord,
    texts: ['请说 面包。', '请说 面包'],
  },
  {
    id: 'face-speak-sentence',
    src: faceSpeakSentence,
    texts: ['请说 宝宝爱吃面包。', '请说 宝宝爱吃面包'],
  },
  {
    id: 'face-speak-target-sentence',
    src: faceSpeakTargetSentence,
    texts: ['宝宝爱吃面包。', '宝宝爱吃面包'],
  },
  {
    id: 'face-result',
    src: faceResult,
    texts: ['太棒了！你已经认识了面包的“面”字，还会读面包啦！'],
  },
]

export default voiceClips
