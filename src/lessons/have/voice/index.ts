import type { VoiceClip } from '@/audio/voice/types'

import theChar from './have-char.mp3'
import theCorrect from './have-correct.mp3'
import theLearnCharShuang from './have-learn-char-shuang.mp3'
import theLearnCharWo from './have-learn-char-wo.mp3'
import theLearnFinal from './have-learn-final.mp3'
import theLearnIntro from './have-learn-intro.mp3'
import theLearnSentence from './have-learn-sentence.mp3'
import thePlayDone from './have-play-done.mp3'
import thePlaySpeech from './have-play-speech.mp3'
import thePracticeListen from './have-practice-listen.mp3'
import thePracticePicture from './have-practice-picture.mp3'
import thePracticeShape from './have-practice-shape.mp3'
import theResult from './have-result.mp3'
import theSpeakChar from './have-speak-char.mp3'
import theSpeakSentence from './have-speak-sentence.mp3'
import theSpeakTargetSentence from './have-speak-target-sentence.mp3'
import theSpeakWord from './have-speak-word.mp3'
import theWord from './have-word.mp3'
import theWriteDone from './have-write-done.mp3'
import theWriteSpeech from './have-write-speech.mp3'

/** 宝箱里有什么字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'have-char',
    src: theChar,
    texts: ['有', '有。'],
  },
  {
    id: 'have-correct',
    src: theCorrect,
    texts: ['答对了，这是「有」字。'],
  },
  {
    id: 'have-word',
    src: theWord,
    texts: ['没有'],
  },
  {
    id: 'have-play-speech',
    src: thePlaySpeech,
    texts: ['小宝贝们藏在宝箱旁边，点一点把它们放进宝箱，看看宝箱里有什么！'],
  },
  {
    id: 'have-play-done',
    src: thePlayDone,
    texts: ['宝箱里有宝贝啦！这就是有的有。'],
  },
  {
    id: 'have-learn-intro',
    src: theLearnIntro,
    texts: ['看一遍「有」怎么写。有，有的有。上面是一横一撇，下面是月字底，里面两横。'],
  },
  {
    id: 'have-learn-char-wo',
    src: theLearnCharWo,
    texts: ['我', '我。'],
  },
  {
    id: 'have-learn-char-shuang',
    src: theLearnCharShuang,
    texts: ['双', '双。'],
  },
  {
    id: 'have-learn-sentence',
    src: theLearnSentence,
    texts: ['记住这句话：我有一双小手。'],
  },
  {
    id: 'have-learn-final',
    src: theLearnFinal,
    texts: ['手。我有一双小手！拼好啦！'],
  },
  {
    id: 'have-practice-listen',
    src: thePracticeListen,
    texts: ['听一听，哪个字读有的有？请找出「有」字。'],
  },
  {
    id: 'have-practice-picture',
    src: thePracticePicture,
    texts: ['宝箱里有好多小宝贝，说的是哪个字？请找出「有」字。'],
  },
  {
    id: 'have-practice-shape',
    src: thePracticeShape,
    texts: ['看字形：上面横撇头，下面月字底，里面两横。哪个是「有」字？'],
  },
  {
    id: 'have-write-speech',
    src: theWriteSpeech,
    texts: ['记住有的有：先写一横，再写一撇，下面写竖，再写横折钩，里面两横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'have-write-done',
    src: theWriteDone,
    texts: ['「有」写出来了'],
  },
  {
    id: 'have-speak-char',
    src: theSpeakChar,
    texts: ['请说 有。', '请说 有'],
  },
  {
    id: 'have-speak-word',
    src: theSpeakWord,
    texts: ['请说 没有。', '请说 没有'],
  },
  {
    id: 'have-speak-sentence',
    src: theSpeakSentence,
    texts: ['请说 我有一双小手。', '请说 我有一双小手'],
  },
  {
    id: 'have-speak-target-sentence',
    src: theSpeakTargetSentence,
    texts: ['我有一双小手。', '我有一双小手'],
  },
  {
    id: 'have-result',
    src: theResult,
    texts: ['太棒了！你已经认识了有，还会说没有啦！'],
  },
]

export default voiceClips
