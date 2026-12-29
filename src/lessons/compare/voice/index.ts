import type { VoiceClip } from '@/audio/voice/types'

import compareChar from './compare-char.mp3'
import compareCorrect from './compare-correct.mp3'
import compareLearnCharMen from './compare-learn-char-men.mp3'
import compareLearnCharWo from './compare-learn-char-wo.mp3'
import compareLearnCharYi from './compare-learn-char-yi.mp3'
import compareLearnFinal from './compare-learn-final.mp3'
import compareLearnIntro from './compare-learn-intro.mp3'
import compareLearnSentence from './compare-learn-sentence.mp3'
import comparePlayDone from './compare-play-done.mp3'
import comparePlaySpeech from './compare-play-speech.mp3'
import comparePracticeListen from './compare-practice-listen.mp3'
import comparePracticePicture from './compare-practice-picture.mp3'
import comparePracticeShape from './compare-practice-shape.mp3'
import compareResult from './compare-result.mp3'
import compareSpeakChar from './compare-speak-char.mp3'
import compareSpeakSentence from './compare-speak-sentence.mp3'
import compareSpeakTargetSentence from './compare-speak-target-sentence.mp3'
import compareSpeakWord from './compare-speak-word.mp3'
import compareWord from './compare-word.mp3'
import compareWriteDone from './compare-write-done.mp3'
import compareWriteSpeech from './compare-write-speech.mp3'

/** 比字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'compare-char',
    src: compareChar,
    texts: ['比', '比。'],
  },
  {
    id: 'compare-correct',
    src: compareCorrect,
    texts: ['答对了，这是「比」字。'],
  },
  {
    id: 'compare-word',
    src: compareWord,
    texts: ['比较'],
  },
  {
    id: 'compare-play-speech',
    src: comparePlaySpeech,
    texts: ['两只小兔子站在一起比一比。点一点长得更高的那只小兔子，跟着读一遍比较的“比”。'],
  },
  {
    id: 'compare-play-done',
    src: comparePlayDone,
    texts: ['三组小兔子都比过啦！它们都是比较的“比”。'],
  },
  {
    id: 'compare-learn-intro',
    src: compareLearnIntro,
    texts: ['看一遍「比」怎么写。比，比较的比。左边是横和竖提，右边是撇和竖弯钩，两个匕并排站在一起。'],
  },
  {
    id: 'compare-learn-char-wo',
    src: compareLearnCharWo,
    texts: ['我', '我。'],
  },
  {
    id: 'compare-learn-char-men',
    src: compareLearnCharMen,
    texts: ['们', '们。'],
  },
  {
    id: 'compare-learn-char-yi',
    src: compareLearnCharYi,
    texts: ['一', '一。'],
  },
  {
    id: 'compare-learn-sentence',
    src: compareLearnSentence,
    texts: ['记住这句话：我们比一比。'],
  },
  {
    id: 'compare-learn-final',
    src: compareLearnFinal,
    texts: ['比。我们比一比！拼好啦！'],
  },
  {
    id: 'compare-practice-listen',
    src: comparePracticeListen,
    texts: ['听一听：比较的“比”字。请把它找出来。'],
  },
  {
    id: 'compare-practice-picture',
    src: comparePracticePicture,
    texts: ['两只小兔子在比高矮。请找出比较的“比”字。'],
  },
  {
    id: 'compare-practice-shape',
    src: comparePracticeShape,
    texts: ['看字形：左边一个匕，右边一个匕，并排站在一起。哪个是比较的“比”字？'],
  },
  {
    id: 'compare-write-speech',
    src: compareWriteSpeech,
    texts: ['记住比较的“比”：先写左边横和竖提，再写右边撇和竖弯钩，两个匕并排站。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'compare-write-done',
    src: compareWriteDone,
    texts: ['「比」写出来了'],
  },
  {
    id: 'compare-speak-char',
    src: compareSpeakChar,
    texts: ['请说 比。', '请说 比'],
  },
  {
    id: 'compare-speak-word',
    src: compareSpeakWord,
    texts: ['请说 比较。', '请说 比较'],
  },
  {
    id: 'compare-speak-sentence',
    src: compareSpeakSentence,
    texts: ['请说 我们比一比。', '请说 我们比一比'],
  },
  {
    id: 'compare-speak-target-sentence',
    src: compareSpeakTargetSentence,
    texts: ['我们比一比。', '我们比一比'],
  },
  {
    id: 'compare-result',
    src: compareResult,
    texts: ['太棒了！你已经认识了比较的“比”字，还会说比较啦！'],
  },
]

export default voiceClips
