import type { VoiceClip } from '@/audio/voice/types'

import electricChar from './electric-char.mp3'
import electricCorrect from './electric-correct.mp3'
import electricLearnCharDeng from './electric-learn-char-deng.mp3'
import electricLearnCharJing from './electric-learn-char-jing.mp3'
import electricLearnCharLiang from './electric-learn-char-liang.mp3'
import electricLearnFinal from './electric-learn-final.mp3'
import electricLearnIntro from './electric-learn-intro.mp3'
import electricLearnSentence from './electric-learn-sentence.mp3'
import electricPlayDone from './electric-play-done.mp3'
import electricPlaySpeech from './electric-play-speech.mp3'
import electricPracticeListen from './electric-practice-listen.mp3'
import electricPracticePicture from './electric-practice-picture.mp3'
import electricPracticeShape from './electric-practice-shape.mp3'
import electricResult from './electric-result.mp3'
import electricSpeakChar from './electric-speak-char.mp3'
import electricSpeakSentence from './electric-speak-sentence.mp3'
import electricSpeakTargetSentence from './electric-speak-target-sentence.mp3'
import electricSpeakWord from './electric-speak-word.mp3'
import electricWordDiandeng from './electric-word-diandeng.mp3'
import electricWriteDone from './electric-write-done.mp3'
import electricWriteSpeech from './electric-write-speech.mp3'

/** 电字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'electric-char',
    src: electricChar,
    texts: ['电', '电。'],
  },
  {
    id: 'electric-play-speech',
    src: electricPlaySpeech,
    texts: ['天黑啦，小屋里的灯泡还没亮呢！点一挂着的小灯泡，让它一盏一盏亮起来，跟着读一遍“电”。'],
  },
  {
    id: 'electric-play-done',
    src: electricPlayDone,
    texts: ['小灯泡都亮啦！这就是电灯的“电”。'],
  },
  {
    id: 'electric-learn-intro',
    src: electricLearnIntro,
    texts: ['看一遍「电」怎么写。电，电灯的电。先写左边一竖，再写横折，然后里面一横，再写底下一横，最后竖弯钩往右弯出去。'],
  },
  {
    id: 'electric-learn-char-deng',
    src: electricLearnCharDeng,
    texts: ['灯', '灯。'],
  },
  {
    id: 'electric-learn-char-liang',
    src: electricLearnCharLiang,
    texts: ['亮', '亮。'],
  },
  {
    id: 'electric-learn-char-jing',
    src: electricLearnCharJing,
    texts: ['晶', '晶。'],
  },
  {
    id: 'electric-learn-sentence',
    src: electricLearnSentence,
    texts: ['记住这句话：电灯亮晶晶。'],
  },
  {
    id: 'electric-learn-final',
    src: electricLearnFinal,
    texts: ['晶。电灯亮晶晶！拼好啦！'],
  },
  {
    id: 'electric-word-diandeng',
    src: electricWordDiandeng,
    texts: ['电灯'],
  },
  {
    id: 'electric-practice-listen',
    src: electricPracticeListen,
    texts: ['听一听：电灯的“电”字。请把它找出来。'],
  },
  {
    id: 'electric-practice-picture',
    src: electricPracticePicture,
    texts: ['这是亮闪闪的小灯泡。请找出“电”字。'],
  },
  {
    id: 'electric-practice-shape',
    src: electricPracticeShape,
    texts: ['看字形：日字下面藏着一个竖弯钩。哪个是“电”字？'],
  },
  {
    id: 'electric-correct',
    src: electricCorrect,
    texts: ['答对了，这是「电」字。'],
  },
  {
    id: 'electric-write-speech',
    src: electricWriteSpeech,
    texts: ['记住电灯的“电”：先写左边一竖，再写横折，然后里面一横，再写底下一横，最后竖弯钩往右弯出去。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'electric-write-done',
    src: electricWriteDone,
    texts: ['「电」写出来了'],
  },
  {
    id: 'electric-speak-char',
    src: electricSpeakChar,
    texts: ['请说 电。', '请说 电'],
  },
  {
    id: 'electric-speak-word',
    src: electricSpeakWord,
    texts: ['请说 电灯。', '请说 电灯'],
  },
  {
    id: 'electric-speak-sentence',
    src: electricSpeakSentence,
    texts: ['请说 电灯亮晶晶。', '请说 电灯亮晶晶'],
  },
  {
    id: 'electric-speak-target-sentence',
    src: electricSpeakTargetSentence,
    texts: ['电灯亮晶晶。', '电灯亮晶晶'],
  },
  {
    id: 'electric-result',
    src: electricResult,
    texts: ['太棒了！你已经认识电灯的“电”字，还会读电灯啦！'],
  },
]

export default voiceClips
