import type { VoiceClip } from '@/audio/voice/types'

import workChar from './work-char.mp3'
import workCorrect from './work-correct.mp3'
import workLearnCharGan from './work-learn-char-gan.mp3'
import workLearnCharHuo from './work-learn-char-huo.mp3'
import workLearnCharRen from './work-learn-char-ren.mp3'
import workLearnCharZai from './work-learn-char-zai.mp3'
import workLearnFinal from './work-learn-final.mp3'
import workLearnIntro from './work-learn-intro.mp3'
import workLearnSentence from './work-learn-sentence.mp3'
import workPlayDone from './work-play-done.mp3'
import workPlaySpeech from './work-play-speech.mp3'
import workPracticeListen from './work-practice-listen.mp3'
import workPracticePicture from './work-practice-picture.mp3'
import workPracticeShape from './work-practice-shape.mp3'
import workResult from './work-result.mp3'
import workSpeakChar from './work-speak-char.mp3'
import workSpeakSentence from './work-speak-sentence.mp3'
import workSpeakTargetSentence from './work-speak-target-sentence.mp3'
import workSpeakWord from './work-speak-word.mp3'
import workWordGongren from './work-word-gongren.mp3'
import workWriteDone from './work-write-done.mp3'
import workWriteSpeech from './work-write-speech.mp3'

/** 「工」字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'work-char',
    src: workChar,
    texts: ['工', '工。'],
  },
  {
    id: 'work-correct',
    src: workCorrect,
    texts: ['答对了，这是「工」字。'],
  },
  {
    id: 'work-word-gongren',
    src: workWordGongren,
    texts: ['工人'],
  },
  {
    id: 'work-play-speech',
    src: workPlaySpeech,
    texts: ['小工人要搭工作台啦！点一点旁边的木板，把它搭到架子上，跟着读一遍“工”。'],
  },
  {
    id: 'work-play-done',
    src: workPlayDone,
    texts: ['三块木板都搭好啦！这就是工人的“工”。'],
  },
  {
    id: 'work-learn-intro',
    src: workLearnIntro,
    texts: ['看一遍「工」怎么写。工，工人的工。上面一横，中间一竖，下面一横。'],
  },
  {
    id: 'work-learn-char-ren',
    src: workLearnCharRen,
    texts: ['人', '人。'],
  },
  {
    id: 'work-learn-char-zai',
    src: workLearnCharZai,
    texts: ['在', '在。'],
  },
  {
    id: 'work-learn-char-gan',
    src: workLearnCharGan,
    texts: ['干', '干。'],
  },
  {
    id: 'work-learn-char-huo',
    src: workLearnCharHuo,
    texts: ['活', '活。'],
  },
  {
    id: 'work-learn-sentence',
    src: workLearnSentence,
    texts: ['记住这句话：工人在干活。'],
  },
  {
    id: 'work-learn-final',
    src: workLearnFinal,
    texts: ['活。工人在干活！拼好啦！'],
  },
  {
    id: 'work-practice-listen',
    src: workPracticeListen,
    texts: ['听一听：工人的“工”字。请把它找出来。'],
  },
  {
    id: 'work-practice-picture',
    src: workPracticePicture,
    texts: ['这是戴着安全帽干活的工人。请找出工人的“工”字。'],
  },
  {
    id: 'work-practice-shape',
    src: workPracticeShape,
    texts: ['看字形：上面一横，中间一竖，下面一横。哪个是工人的“工”字？'],
  },
  {
    id: 'work-write-speech',
    src: workWriteSpeech,
    texts: ['记住工人的“工”：先写上面一横，再写中间一竖，最后写下面一横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'work-write-done',
    src: workWriteDone,
    texts: ['「工」写出来了'],
  },
  {
    id: 'work-speak-char',
    src: workSpeakChar,
    texts: ['请说 工。', '请说 工'],
  },
  {
    id: 'work-speak-word',
    src: workSpeakWord,
    texts: ['请说 工人。', '请说 工人'],
  },
  {
    id: 'work-speak-sentence',
    src: workSpeakSentence,
    texts: ['请说 工人在干活。', '请说 工人在干活'],
  },
  {
    id: 'work-speak-target-sentence',
    src: workSpeakTargetSentence,
    texts: ['工人在干活。', '工人在干活'],
  },
  {
    id: 'work-result',
    src: workResult,
    texts: ['太棒了！你已经认识了工人的“工”字，还会读工人啦！'],
  },
]

export default voiceClips
