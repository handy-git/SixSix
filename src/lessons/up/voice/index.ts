import type { VoiceClip } from '@/audio/voice/types'

import upChar from './up-char.mp3'
import upCorrect from './up-correct.mp3'
import upLearnCharFei from './up-learn-char-fei.mp3'
import upLearnCharHuo from './up-learn-char-huo.mp3'
import upLearnCharJian from './up-learn-char-jian.mp3'
import upLearnCharXiang from './up-learn-char-xiang.mp3'
import upLearnFinal from './up-learn-final.mp3'
import upLearnIntro from './up-learn-intro.mp3'
import upLearnSentence from './up-learn-sentence.mp3'
import upPlayDone from './up-play-done.mp3'
import upPlaySpeech from './up-play-speech.mp3'
import upPracticeListen from './up-practice-listen.mp3'
import upPracticePicture from './up-practice-picture.mp3'
import upPracticeShape from './up-practice-shape.mp3'
import upResult from './up-result.mp3'
import upSpeakChar from './up-speak-char.mp3'
import upSpeakSentence from './up-speak-sentence.mp3'
import upSpeakTargetSentence from './up-speak-target-sentence.mp3'
import upSpeakWord from './up-speak-word.mp3'
import upWordShangmian from './up-word-shangmian.mp3'
import upWriteDone from './up-write-done.mp3'
import upWriteSpeech from './up-write-speech.mp3'

/** 上字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'up-char',
    src: upChar,
    texts: ['上', '上。'],
  },
  {
    id: 'up-play-speech',
    src: upPlaySpeech,
    texts: ['小火箭要飞上天啦！点亮空中的小星星，给火箭加上燃料，跟着读一遍“上”。'],
  },
  {
    id: 'up-play-done',
    src: upPlayDone,
    texts: ['火箭飞上天啦！这就是上下的“上”。'],
  },
  {
    id: 'up-learn-intro',
    src: upLearnIntro,
    texts: ['看一遍「上」怎么写。上，上面的上。先写一竖站中间，再写两横，短横在上，长横在下。'],
  },
  {
    id: 'up-learn-char-huo',
    src: upLearnCharHuo,
    texts: ['火', '火。'],
  },
  {
    id: 'up-learn-char-jian',
    src: upLearnCharJian,
    texts: ['箭', '箭。'],
  },
  {
    id: 'up-learn-char-xiang',
    src: upLearnCharXiang,
    texts: ['向', '向。'],
  },
  {
    id: 'up-learn-char-fei',
    src: upLearnCharFei,
    texts: ['飞', '飞。'],
  },
  {
    id: 'up-learn-sentence',
    src: upLearnSentence,
    texts: ['记住这句话：火箭向上飞。'],
  },
  {
    id: 'up-learn-final',
    src: upLearnFinal,
    texts: ['飞。火箭向上飞！拼好啦！'],
  },
  {
    id: 'up-word-shangmian',
    src: upWordShangmian,
    texts: ['上面'],
  },
  {
    id: 'up-practice-listen',
    src: upPracticeListen,
    texts: ['听一听：上下的“上”字。请把它找出来。'],
  },
  {
    id: 'up-practice-picture',
    src: upPracticePicture,
    texts: ['火箭高高地飞到了上面。请找出“上”字。'],
  },
  {
    id: 'up-practice-shape',
    src: upPracticeShape,
    texts: ['看字形：中间一竖，上下两横。哪个是“上”字？'],
  },
  {
    id: 'up-correct',
    src: upCorrect,
    texts: ['答对了，这是「上」字。'],
  },
  {
    id: 'up-write-speech',
    src: upWriteSpeech,
    texts: ['记住上面的“上”：先写中间一竖，再写上面短横，最后写下面长横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'up-write-done',
    src: upWriteDone,
    texts: ['「上」写出来了'],
  },
  {
    id: 'up-speak-char',
    src: upSpeakChar,
    texts: ['请说 上。', '请说 上'],
  },
  {
    id: 'up-speak-word',
    src: upSpeakWord,
    texts: ['请说 上面。', '请说 上面'],
  },
  {
    id: 'up-speak-sentence',
    src: upSpeakSentence,
    texts: ['请说 火箭向上飞。', '请说 火箭向上飞'],
  },
  {
    id: 'up-speak-target-sentence',
    src: upSpeakTargetSentence,
    texts: ['火箭向上飞。', '火箭向上飞'],
  },
  {
    id: 'up-result',
    src: upResult,
    texts: ['太棒了！你已经认识上下的“上”字，还会读上面啦！'],
  },
]

export default voiceClips
