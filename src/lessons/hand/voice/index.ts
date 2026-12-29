import type { VoiceClip } from '@/audio/voice/types'

import handChar from './hand-char.mp3'
import handCorrect from './hand-correct.mp3'
import handLearnCharShuang from './hand-learn-char-shuang.mp3'
import handLearnCharWo from './hand-learn-char-wo.mp3'
import handLearnCharXiao from './hand-learn-char-xiao.mp3'
import handLearnCharYi from './hand-learn-char-yi.mp3'
import handLearnCharYou from './hand-learn-char-you.mp3'
import handLearnFinal from './hand-learn-final.mp3'
import handLearnIntro from './hand-learn-intro.mp3'
import handLearnSentence from './hand-learn-sentence.mp3'
import handPlayDone from './hand-play-done.mp3'
import handPlaySpeech from './hand-play-speech.mp3'
import handPracticeListen from './hand-practice-listen.mp3'
import handPracticePicture from './hand-practice-picture.mp3'
import handPracticeShape from './hand-practice-shape.mp3'
import handResult from './hand-result.mp3'
import handSpeakChar from './hand-speak-char.mp3'
import handSpeakSentence from './hand-speak-sentence.mp3'
import handSpeakTargetSentence from './hand-speak-target-sentence.mp3'
import handSpeakWord from './hand-speak-word.mp3'
import handWordXiaoshou from './hand-word-xiaoshou.mp3'
import handWriteDone from './hand-write-done.mp3'
import handWriteSpeech from './hand-write-speech.mp3'

/** 手字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'hand-char',
    src: handChar,
    texts: ['手', '手。'],
  },
  {
    id: 'hand-play-speech',
    src: handPlaySpeech,
    texts: ['小手拍拍，印章盖一盖！点一点小手印章，跟着读一遍“手”。'],
  },
  {
    id: 'hand-play-done',
    src: handPlayDone,
    texts: ['三个小手印都盖好啦！这就是小手的“手”。'],
  },
  {
    id: 'hand-learn-intro',
    src: handLearnIntro,
    texts: ['看一遍「手」怎么写。手，小手的手。先写一撇，再写两横，最后竖钩勾起来。'],
  },
  {
    id: 'hand-learn-char-wo',
    src: handLearnCharWo,
    texts: ['我', '我。'],
  },
  {
    id: 'hand-learn-char-you',
    src: handLearnCharYou,
    texts: ['有', '有。'],
  },
  {
    id: 'hand-learn-char-yi',
    src: handLearnCharYi,
    texts: ['一', '一。'],
  },
  {
    id: 'hand-learn-char-shuang',
    src: handLearnCharShuang,
    texts: ['双', '双。'],
  },
  {
    id: 'hand-learn-char-xiao',
    src: handLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'hand-learn-sentence',
    src: handLearnSentence,
    texts: ['记住这句话：我有一双小手。'],
  },
  {
    id: 'hand-learn-final',
    src: handLearnFinal,
    texts: ['手。我有一双小手！拼好啦！'],
  },
  {
    id: 'hand-word-xiaoshou',
    src: handWordXiaoshou,
    texts: ['小手'],
  },
  {
    id: 'hand-practice-listen',
    src: handPracticeListen,
    texts: ['听一听：小手的“手”字。请把它找出来。'],
  },
  {
    id: 'hand-practice-picture',
    src: handPracticePicture,
    texts: ['这是一双小手。请找出“手”字。'],
  },
  {
    id: 'hand-practice-shape',
    src: handPracticeShape,
    texts: ['看字形：先一撇，两横并排，最后竖钩勾起来。哪个是“手”字？'],
  },
  {
    id: 'hand-correct',
    src: handCorrect,
    texts: ['答对了，这是「手」字。'],
  },
  {
    id: 'hand-write-speech',
    src: handWriteSpeech,
    texts: ['记住小手的“手”：先写一撇，再写两横，最后写竖钩勾起来。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'hand-write-done',
    src: handWriteDone,
    texts: ['「手」写出来了'],
  },
  {
    id: 'hand-speak-char',
    src: handSpeakChar,
    texts: ['请说 手。', '请说 手'],
  },
  {
    id: 'hand-speak-word',
    src: handSpeakWord,
    texts: ['请说 小手。', '请说 小手'],
  },
  {
    id: 'hand-speak-sentence',
    src: handSpeakSentence,
    texts: ['请说 我有一双小手。', '请说 我有一双小手'],
  },
  {
    id: 'hand-speak-target-sentence',
    src: handSpeakTargetSentence,
    texts: ['我有一双小手。', '我有一双小手'],
  },
  {
    id: 'hand-result',
    src: handResult,
    texts: ['太棒了！你已经认识小手的“手”字，还会读小手啦！'],
  },
]

export default voiceClips
