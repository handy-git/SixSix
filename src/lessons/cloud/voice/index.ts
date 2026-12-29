import type { VoiceClip } from '@/audio/voice/types'

import cloudChar from './cloud-char.mp3'
import cloudCorrect from './cloud-correct.mp3'
import cloudLearnCharBai from './cloud-learn-char-bai.mp3'
import cloudLearnCharPiao from './cloud-learn-char-piao.mp3'
import cloudLearnCharShang from './cloud-learn-char-shang.mp3'
import cloudLearnCharTian from './cloud-learn-char-tian.mp3'
import cloudLearnFinal from './cloud-learn-final.mp3'
import cloudLearnIntro from './cloud-learn-intro.mp3'
import cloudLearnSentence from './cloud-learn-sentence.mp3'
import cloudPlayDone from './cloud-play-done.mp3'
import cloudPlaySpeech from './cloud-play-speech.mp3'
import cloudPracticeListen from './cloud-practice-listen.mp3'
import cloudPracticePicture from './cloud-practice-picture.mp3'
import cloudPracticeShape from './cloud-practice-shape.mp3'
import cloudResult from './cloud-result.mp3'
import cloudSpeakChar from './cloud-speak-char.mp3'
import cloudSpeakSentence from './cloud-speak-sentence.mp3'
import cloudSpeakTargetSentence from './cloud-speak-target-sentence.mp3'
import cloudSpeakWord from './cloud-speak-word.mp3'
import cloudWordBaiyun from './cloud-word-baiyun.mp3'
import cloudWriteDone from './cloud-write-done.mp3'
import cloudWriteSpeech from './cloud-write-speech.mp3'

/** 云字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'cloud-char',
    src: cloudChar,
    texts: ['云', '云。'],
  },
  {
    id: 'cloud-correct',
    src: cloudCorrect,
    texts: ['答对了，这是「云」字。'],
  },
  {
    id: 'cloud-word-baiyun',
    src: cloudWordBaiyun,
    texts: ['白云'],
  },
  {
    id: 'cloud-play-speech',
    src: cloudPlaySpeech,
    texts: ['蓝蓝的天上白云飘！点一点草地上的小白云，送它们飘上天空，这就是白云的「云」。'],
  },
  {
    id: 'cloud-play-done',
    src: cloudPlayDone,
    texts: ['三朵白云都飘上天啦！这就是白云的云。'],
  },
  {
    id: 'cloud-learn-intro',
    src: cloudLearnIntro,
    texts: ['看一遍「云」怎么写。云，白云的云。上面两横，下面撇折加点，像一朵软软的云。'],
  },
  {
    id: 'cloud-learn-char-tian',
    src: cloudLearnCharTian,
    texts: ['天', '天。'],
  },
  {
    id: 'cloud-learn-char-shang',
    src: cloudLearnCharShang,
    texts: ['上', '上。'],
  },
  {
    id: 'cloud-learn-char-bai',
    src: cloudLearnCharBai,
    texts: ['白', '白。'],
  },
  {
    id: 'cloud-learn-char-piao',
    src: cloudLearnCharPiao,
    texts: ['飘', '飘。'],
  },
  {
    id: 'cloud-learn-sentence',
    src: cloudLearnSentence,
    texts: ['记住这句话：天上白云飘。'],
  },
  {
    id: 'cloud-learn-final',
    src: cloudLearnFinal,
    texts: ['飘。天上白云飘！拼好啦！'],
  },
  {
    id: 'cloud-practice-listen',
    src: cloudPracticeListen,
    texts: ['听一听：白云的“云”字。请把它找出来。'],
  },
  {
    id: 'cloud-practice-picture',
    src: cloudPracticePicture,
    texts: ['蓝蓝的天上飘着白云。请找出“云”字。'],
  },
  {
    id: 'cloud-practice-shape',
    src: cloudPracticeShape,
    texts: ['看字形：上面两横，下面撇折加点。哪个是“云”字？'],
  },
  {
    id: 'cloud-write-speech',
    src: cloudWriteSpeech,
    texts: ['记住白云的“云”：先写两横，再写撇折，最后写一点。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'cloud-write-done',
    src: cloudWriteDone,
    texts: ['「云」写出来了'],
  },
  {
    id: 'cloud-speak-char',
    src: cloudSpeakChar,
    texts: ['请说 云。', '请说 云'],
  },
  {
    id: 'cloud-speak-word',
    src: cloudSpeakWord,
    texts: ['请说 白云。', '请说 白云'],
  },
  {
    id: 'cloud-speak-sentence',
    src: cloudSpeakSentence,
    texts: ['请说 天上白云飘。', '请说 天上白云飘'],
  },
  {
    id: 'cloud-speak-target-sentence',
    src: cloudSpeakTargetSentence,
    texts: ['天上白云飘。', '天上白云飘'],
  },
  {
    id: 'cloud-result',
    src: cloudResult,
    texts: ['太棒了！你已经认识了白云的“云”字，还会读白云啦！'],
  },
]

export default voiceClips
