import type { VoiceClip } from '@/audio/voice/types'

import baChar from './ba-char.mp3'
import baCorrect from './ba-correct.mp3'
import baWordWeiba from './ba-word-weiba.mp3'
import baLearnCharDa from './ba-learn-char-da.mp3'
import baLearnCharShu from './ba-learn-char-shu.mp3'
import baLearnCharSong from './ba-learn-char-song.mp3'
import baLearnCharWei from './ba-learn-char-wei.mp3'
import baLearnFinal from './ba-learn-final.mp3'
import baLearnIntro from './ba-learn-intro.mp3'
import baLearnSentence from './ba-learn-sentence.mp3'
import baPlayDone from './ba-play-done.mp3'
import baPlaySpeech from './ba-play-speech.mp3'
import baPracticeListen from './ba-practice-listen.mp3'
import baPracticePicture from './ba-practice-picture.mp3'
import baPracticeShape from './ba-practice-shape.mp3'
import baResult from './ba-result.mp3'
import baSpeakChar from './ba-speak-char.mp3'
import baSpeakSentence from './ba-speak-sentence.mp3'
import baSpeakTargetSentence from './ba-speak-target-sentence.mp3'
import baSpeakWord from './ba-speak-word.mp3'
import baWriteDone from './ba-write-done.mp3'
import baWriteSpeech from './ba-write-speech.mp3'

/** 小松鼠大尾巴字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'ba-char',
    src: baChar,
    texts: ['巴', '巴。'],
  },
  {
    id: 'ba-correct',
    src: baCorrect,
    texts: ['答对了，这是「巴」字。'],
  },
  {
    id: 'ba-word-weiba',
    src: baWordWeiba,
    texts: ['尾巴'],
  },
  {
    id: 'ba-play-speech',
    src: baPlaySpeech,
    texts: ['小松鼠和小兔躲起来啦！它们的尾巴露在外面，点一点尾巴，把它们找出来吧。'],
  },
  {
    id: 'ba-play-done',
    src: baPlayDone,
    texts: ['找到啦！这就是尾巴的巴。'],
  },
  {
    id: 'ba-learn-intro',
    src: baLearnIntro,
    texts: ['看一遍「巴」怎么写。巴，尾巴的巴。先写横折，再写一竖，然后一横，最后竖弯钩。'],
  },
  {
    id: 'ba-learn-char-song',
    src: baLearnCharSong,
    texts: ['松', '松。'],
  },
  {
    id: 'ba-learn-char-shu',
    src: baLearnCharShu,
    texts: ['鼠', '鼠。'],
  },
  {
    id: 'ba-learn-char-da',
    src: baLearnCharDa,
    texts: ['大', '大。'],
  },
  {
    id: 'ba-learn-char-wei',
    src: baLearnCharWei,
    texts: ['尾', '尾。'],
  },
  {
    id: 'ba-learn-sentence',
    src: baLearnSentence,
    texts: ['记住这句话：松鼠大尾巴。'],
  },
  {
    id: 'ba-learn-final',
    src: baLearnFinal,
    texts: ['巴。松鼠大尾巴！拼好啦！'],
  },
  {
    id: 'ba-practice-listen',
    src: baPracticeListen,
    texts: ['听，小动物甩着大尾巴跑过来。请找出「巴」字。'],
  },
  {
    id: 'ba-practice-picture',
    src: baPracticePicture,
    texts: ['这是小动物毛茸茸的大尾巴。请找出尾巴的「巴」字。'],
  },
  {
    id: 'ba-practice-shape',
    src: baPracticeShape,
    texts: ['看字形：横折、竖、横、竖弯钩。哪个是「巴」字？'],
  },
  {
    id: 'ba-write-speech',
    src: baWriteSpeech,
    texts: ['记住尾巴的“巴”：先写横折，再写一竖，然后一横，最后竖弯钩。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'ba-write-done',
    src: baWriteDone,
    texts: ['「巴」写出来了'],
  },
  {
    id: 'ba-speak-char',
    src: baSpeakChar,
    texts: ['请说 巴。', '请说 巴'],
  },
  {
    id: 'ba-speak-word',
    src: baSpeakWord,
    texts: ['请说 尾巴。', '请说 尾巴'],
  },
  {
    id: 'ba-speak-sentence',
    src: baSpeakSentence,
    texts: ['请说 松鼠大尾巴。', '请说 松鼠大尾巴'],
  },
  {
    id: 'ba-speak-target-sentence',
    src: baSpeakTargetSentence,
    texts: ['松鼠大尾巴。', '松鼠大尾巴'],
  },
  {
    id: 'ba-result',
    src: baResult,
    texts: ['太棒了！你已经认识了尾巴的“巴”字！'],
  },
]

export default voiceClips
