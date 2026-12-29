import type { VoiceClip } from '@/audio/voice/types'

import askChar from './ask-char.mp3'
import askCorrect from './ask-correct.mp3'
import askLearnCharDa from './ask-learn-char-da.mp3'
import askLearnCharNi from './ask-learn-char-ni.mp3'
import askLearnCharWo from './ask-learn-char-wo.mp3'
import askLearnFinal from './ask-learn-final.mp3'
import askLearnIntro from './ask-learn-intro.mp3'
import askLearnSentence from './ask-learn-sentence.mp3'
import askPlayDone from './ask-play-done.mp3'
import askPlaySpeech from './ask-play-speech.mp3'
import askPracticeListen from './ask-practice-listen.mp3'
import askPracticePicture from './ask-practice-picture.mp3'
import askPracticeShape from './ask-practice-shape.mp3'
import askResult from './ask-result.mp3'
import askSpeakChar from './ask-speak-char.mp3'
import askSpeakSentence from './ask-speak-sentence.mp3'
import askSpeakTargetSentence from './ask-speak-target-sentence.mp3'
import askSpeakWord from './ask-speak-word.mp3'
import askWordWenti from './ask-word-wenti.mp3'
import askWriteDone from './ask-write-done.mp3'
import askWriteSpeech from './ask-write-speech.mp3'

/** 问字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'ask-char',
    src: askChar,
    texts: ['问', '问。'],
  },
  {
    id: 'ask-correct',
    src: askCorrect,
    texts: ['答对了，这是「问」字。'],
  },
  {
    id: 'ask-word-wenti',
    src: askWordWenti,
    texts: ['问题'],
  },
  {
    id: 'ask-play-speech',
    src: askPlaySpeech,
    texts: ['小狐狸带来三个小问号卡片！点一点，把它们一个个叫醒，跟着读一遍提问的「问」。'],
  },
  {
    id: 'ask-play-done',
    src: askPlayDone,
    texts: ['三个小问号都醒啦！它们都是提问的问。'],
  },
  {
    id: 'ask-learn-intro',
    src: askLearnIntro,
    texts: ['看一遍「问」怎么写。问，问题的问。外面是门字框，里面一个口。'],
  },
  {
    id: 'ask-learn-char-ni',
    src: askLearnCharNi,
    texts: ['你', '你。'],
  },
  {
    id: 'ask-learn-char-wo',
    src: askLearnCharWo,
    texts: ['我', '我。'],
  },
  {
    id: 'ask-learn-char-da',
    src: askLearnCharDa,
    texts: ['答', '答。'],
  },
  {
    id: 'ask-learn-sentence',
    src: askLearnSentence,
    texts: ['记住这句话：你问我答。'],
  },
  {
    id: 'ask-learn-final',
    src: askLearnFinal,
    texts: ['答。你问我答！拼好啦！'],
  },
  {
    id: 'ask-practice-listen',
    src: askPracticeListen,
    texts: ['听一听：问题的“问”字。请把它找出来。'],
  },
  {
    id: 'ask-practice-picture',
    src: askPracticePicture,
    texts: ['这是一个小问号。请找出提问的“问”字。'],
  },
  {
    id: 'ask-practice-shape',
    src: askPracticeShape,
    texts: ['看字形：外面是门字框，里面一个口。哪个是“问”字？'],
  },
  {
    id: 'ask-write-speech',
    src: askWriteSpeech,
    texts: ['记住问题的“问”：外面是门字框，里面一个口。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'ask-write-done',
    src: askWriteDone,
    texts: ['「问」写出来了'],
  },
  {
    id: 'ask-speak-char',
    src: askSpeakChar,
    texts: ['请说 问。', '请说 问'],
  },
  {
    id: 'ask-speak-word',
    src: askSpeakWord,
    texts: ['请说 问题。', '请说 问题'],
  },
  {
    id: 'ask-speak-sentence',
    src: askSpeakSentence,
    texts: ['请说 你问我答。', '请说 你问我答'],
  },
  {
    id: 'ask-speak-target-sentence',
    src: askSpeakTargetSentence,
    texts: ['你问我答。', '你问我答'],
  },
  {
    id: 'ask-result',
    src: askResult,
    texts: ['太棒了！你已经认识了提问的“问”字，还会读问题啦！'],
  },
]

export default voiceClips
