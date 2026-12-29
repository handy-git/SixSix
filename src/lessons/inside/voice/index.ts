import type { VoiceClip } from '@/audio/voice/types'

import insideChar from './inside-char.mp3'
import insideCorrect from './inside-correct.mp3'
import insideLearnCharMao from './inside-learn-char-mao.mp3'
import insideLearnCharWu from './inside-learn-char-wu.mp3'
import insideLearnCharXiao from './inside-learn-char-xiao.mp3'
import insideLearnCharYou from './inside-learn-char-you.mp3'
import insideLearnCharZhi from './inside-learn-char-zhi.mp3'
import insideLearnFinal from './inside-learn-final.mp3'
import insideLearnIntro from './inside-learn-intro.mp3'
import insideLearnSentence from './inside-learn-sentence.mp3'
import insidePlayDone from './inside-play-done.mp3'
import insidePlaySpeech from './inside-play-speech.mp3'
import insidePracticeListen from './inside-practice-listen.mp3'
import insidePracticePicture from './inside-practice-picture.mp3'
import insidePracticeShape from './inside-practice-shape.mp3'
import insideResult from './inside-result.mp3'
import insideSpeakChar from './inside-speak-char.mp3'
import insideSpeakSentence from './inside-speak-sentence.mp3'
import insideSpeakTargetSentence from './inside-speak-target-sentence.mp3'
import insideSpeakWord from './inside-speak-word.mp3'
import insideWord from './inside-word.mp3'
import insideWriteDone from './inside-write-done.mp3'
import insideWriteSpeech from './inside-write-speech.mp3'

/** 「里」字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'inside-char',
    src: insideChar,
    texts: ['里', '里。'],
  },
  {
    id: 'inside-correct',
    src: insideCorrect,
    texts: ['答对了，这是「里」字。'],
  },
  {
    id: 'inside-word',
    src: insideWord,
    texts: ['里面'],
  },
  {
    id: 'inside-play-speech',
    src: insidePlaySpeech,
    texts: ['小盒子打开啦！点一点旁边的小东西，把它放进盒子里面，跟着读一遍“里”。'],
  },
  {
    id: 'inside-play-done',
    src: insidePlayDone,
    texts: ['三样东西都放进盒子里啦！这就是里面的“里”。'],
  },
  {
    id: 'inside-learn-intro',
    src: insideLearnIntro,
    texts: ['看一遍「里」怎么写。里，里面的里。上面是田，下面是土。'],
  },
  {
    id: 'inside-learn-char-wu',
    src: insideLearnCharWu,
    texts: ['屋', '屋。'],
  },
  {
    id: 'inside-learn-char-you',
    src: insideLearnCharYou,
    texts: ['有', '有。'],
  },
  {
    id: 'inside-learn-char-zhi',
    src: insideLearnCharZhi,
    texts: ['只', '只。'],
  },
  {
    id: 'inside-learn-char-xiao',
    src: insideLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'inside-learn-char-mao',
    src: insideLearnCharMao,
    texts: ['猫', '猫。'],
  },
  {
    id: 'inside-learn-sentence',
    src: insideLearnSentence,
    texts: ['记住这句话：屋里有只小猫。'],
  },
  {
    id: 'inside-learn-final',
    src: insideLearnFinal,
    texts: ['猫。屋里有只小猫！拼好啦！'],
  },
  {
    id: 'inside-practice-listen',
    src: insidePracticeListen,
    texts: ['听一听：里面的“里”字。请把它找出来。'],
  },
  {
    id: 'inside-practice-picture',
    src: insidePracticePicture,
    texts: ['这是盒子里面藏着的小东西。请找出里面的“里”字。'],
  },
  {
    id: 'inside-practice-shape',
    src: insidePracticeShape,
    texts: ['看字形：上面是“田”，下面是“土”。哪个是里面的“里”字？'],
  },
  {
    id: 'inside-write-speech',
    src: insideWriteSpeech,
    texts: ['记住里面的“里”：上面是田，下面是土。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'inside-write-done',
    src: insideWriteDone,
    texts: ['「里」写出来了'],
  },
  {
    id: 'inside-speak-char',
    src: insideSpeakChar,
    texts: ['请说 里。', '请说 里'],
  },
  {
    id: 'inside-speak-word',
    src: insideSpeakWord,
    texts: ['请说 里面。', '请说 里面'],
  },
  {
    id: 'inside-speak-sentence',
    src: insideSpeakSentence,
    texts: ['请说 屋里有只小猫。', '请说 屋里有只小猫'],
  },
  {
    id: 'inside-speak-target-sentence',
    src: insideSpeakTargetSentence,
    texts: ['屋里有只小猫。', '屋里有只小猫'],
  },
  {
    id: 'inside-result',
    src: insideResult,
    texts: ['太棒了！你已经认识了里面的“里”字，还会读里面啦！'],
  },
]

export default voiceClips
