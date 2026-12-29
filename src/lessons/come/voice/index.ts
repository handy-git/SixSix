import type { VoiceClip } from '@/audio/voice/types'

import comeChar from './come-char.mp3'
import comeCorrect from './come-correct.mp3'
import comeLearnCharJia from './come-learn-char-jia.mp3'
import comeLearnCharKe from './come-learn-char-ke.mp3'
import comeLearnCharRen from './come-learn-char-ren.mp3'
import comeLearnCharWo from './come-learn-char-wo.mp3'
import comeLearnFinal from './come-learn-final.mp3'
import comeLearnIntro from './come-learn-intro.mp3'
import comeLearnSentence from './come-learn-sentence.mp3'
import comePlayDone from './come-play-done.mp3'
import comePlaySpeech from './come-play-speech.mp3'
import comePracticeListen from './come-practice-listen.mp3'
import comePracticePicture from './come-practice-picture.mp3'
import comePracticeShape from './come-practice-shape.mp3'
import comeResult from './come-result.mp3'
import comeSpeakChar from './come-speak-char.mp3'
import comeSpeakSentence from './come-speak-sentence.mp3'
import comeSpeakTargetSentence from './come-speak-target-sentence.mp3'
import comeSpeakWord from './come-speak-word.mp3'
import comeWordZoulai from './come-word-zoulai.mp3'
import comeWriteDone from './come-write-done.mp3'
import comeWriteSpeech from './come-write-speech.mp3'

/** 来字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'come-char',
    src: comeChar,
    texts: ['来', '来。'],
  },
  {
    id: 'come-play-speech',
    src: comePlaySpeech,
    texts: ['叮咚，小客人来啦！点一点门檐下的小风铃，跟我读一遍“来”。'],
  },
  {
    id: 'come-play-done',
    src: comePlayDone,
    texts: ['小客人都来啦！这就是走来的“来”。'],
  },
  {
    id: 'come-learn-intro',
    src: comeLearnIntro,
    texts: ['看一遍「来」怎么写。来，走来的来。上面一横，两点一撇，中间一横一竖，下面一撇一捺张开脚。'],
  },
  {
    id: 'come-learn-char-ke',
    src: comeLearnCharKe,
    texts: ['客', '客。'],
  },
  {
    id: 'come-learn-char-ren',
    src: comeLearnCharRen,
    texts: ['人', '人。'],
  },
  {
    id: 'come-learn-char-wo',
    src: comeLearnCharWo,
    texts: ['我', '我。'],
  },
  {
    id: 'come-learn-char-jia',
    src: comeLearnCharJia,
    texts: ['家', '家。'],
  },
  {
    id: 'come-learn-sentence',
    src: comeLearnSentence,
    texts: ['记住这句话：客人来我家。'],
  },
  {
    id: 'come-learn-final',
    src: comeLearnFinal,
    texts: ['家。客人来我家！拼好啦！'],
  },
  {
    id: 'come-word-zoulai',
    src: comeWordZoulai,
    texts: ['走来'],
  },
  {
    id: 'come-practice-listen',
    src: comePracticeListen,
    texts: ['听一听：走来的“来”字。请把它找出来。'],
  },
  {
    id: 'come-practice-picture',
    src: comePracticePicture,
    texts: ['小客人沿着小路走来啦。请找出“来”字。'],
  },
  {
    id: 'come-practice-shape',
    src: comePracticeShape,
    texts: ['看字形：上面一横，下面撇捺张开脚，中间一竖串起来。哪个是“来”字？'],
  },
  {
    id: 'come-correct',
    src: comeCorrect,
    texts: ['答对了，这是「来」字。'],
  },
  {
    id: 'come-write-speech',
    src: comeWriteSpeech,
    texts: ['记住走来的“来”：先写上面一横，再写点和撇，接着一横一竖，最后撇和捺张开脚。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'come-write-done',
    src: comeWriteDone,
    texts: ['「来」写出来了'],
  },
  {
    id: 'come-speak-char',
    src: comeSpeakChar,
    texts: ['请说 来。', '请说 来'],
  },
  {
    id: 'come-speak-word',
    src: comeSpeakWord,
    texts: ['请说 走来。', '请说 走来'],
  },
  {
    id: 'come-speak-sentence',
    src: comeSpeakSentence,
    texts: ['请说 客人来我家。', '请说 客人来我家'],
  },
  {
    id: 'come-speak-target-sentence',
    src: comeSpeakTargetSentence,
    texts: ['客人来我家。', '客人来我家'],
  },
  {
    id: 'come-result',
    src: comeResult,
    texts: ['太棒了！你已经认识走来的“来”字，还会读走来啦！'],
  },
]

export default voiceClips
