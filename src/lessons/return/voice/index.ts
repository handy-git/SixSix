import type { VoiceClip } from '@/audio/voice/types'

import returnChar from './return-char.mp3'
import returnCorrect from './return-correct.mp3'
import returnLearnCharJia from './return-learn-char-jia.mp3'
import returnLearnCharLe from './return-learn-char-le.mp3'
import returnLearnCharXiao from './return-learn-char-xiao.mp3'
import returnLearnCharYa from './return-learn-char-ya.mp3'
import returnLearnFinal from './return-learn-final.mp3'
import returnLearnIntro from './return-learn-intro.mp3'
import returnLearnSentence from './return-learn-sentence.mp3'
import returnPlayDone from './return-play-done.mp3'
import returnPlaySpeech from './return-play-speech.mp3'
import returnPracticeListen from './return-practice-listen.mp3'
import returnPracticePicture from './return-practice-picture.mp3'
import returnPracticeShape from './return-practice-shape.mp3'
import returnResult from './return-result.mp3'
import returnSpeakChar from './return-speak-char.mp3'
import returnSpeakSentence from './return-speak-sentence.mp3'
import returnSpeakTargetSentence from './return-speak-target-sentence.mp3'
import returnSpeakWord from './return-speak-word.mp3'
import returnWordHuijia from './return-word-huijia.mp3'
import returnWriteDone from './return-write-done.mp3'
import returnWriteSpeech from './return-write-speech.mp3'

/** 「回」字包的全部预生成语音 */
const voiceClips: VoiceClip[] = [
  {
    id: 'return-char',
    src: returnChar,
    texts: ['回', '回。'],
  },
  {
    id: 'return-play-speech',
    src: returnPlaySpeech,
    texts: ['三只小鸭跑出去玩啦！点一点小鸭，让它摇摇摆摆走回圆圆的小门里，跟着读一遍“回”。'],
  },
  {
    id: 'return-play-done',
    src: returnPlayDone,
    texts: ['小鸭都回家啦！这就是回来的“回”。'],
  },
  {
    id: 'return-learn-intro',
    src: returnLearnIntro,
    texts: ['看一遍「回」怎么写。回，回来的回。外面一个大口框，里面一个小口，大口套小口就是回。'],
  },
  {
    id: 'return-learn-char-xiao',
    src: returnLearnCharXiao,
    texts: ['小', '小。'],
  },
  {
    id: 'return-learn-char-ya',
    src: returnLearnCharYa,
    texts: ['鸭', '鸭。'],
  },
  {
    id: 'return-learn-char-jia',
    src: returnLearnCharJia,
    texts: ['家', '家。'],
  },
  {
    id: 'return-learn-char-le',
    src: returnLearnCharLe,
    texts: ['了', '了。'],
  },
  {
    id: 'return-learn-sentence',
    src: returnLearnSentence,
    texts: ['记住这句话：小鸭回家了。'],
  },
  {
    id: 'return-learn-final',
    src: returnLearnFinal,
    texts: ['了。小鸭回家了！拼好啦！'],
  },
  {
    id: 'return-practice-listen',
    src: returnPracticeListen,
    texts: ['听一听：回来的“回”字。请把它找出来。'],
  },
  {
    id: 'return-practice-picture',
    src: returnPracticePicture,
    texts: ['这是小鸭玩累了，走回自己的家。请找出“回”字。'],
  },
  {
    id: 'return-practice-shape',
    src: returnPracticeShape,
    texts: ['看字形：外面一个大口框，里面一个小口。哪个是“回”字？'],
  },
  {
    id: 'return-correct',
    src: returnCorrect,
    texts: ['答对了，这是「回」字。'],
  },
  {
    id: 'return-write-speech',
    src: returnWriteSpeech,
    texts: ['记住回来的“回”：先写外面大口框的竖和横折，再写里面小口的竖和横折，最后写里面两横。按住红点，跟着笔顺写一写吧。'],
  },
  {
    id: 'return-write-done',
    src: returnWriteDone,
    texts: ['「回」写出来了'],
  },
  {
    id: 'return-speak-char',
    src: returnSpeakChar,
    texts: ['请说 回。', '请说 回'],
  },
  {
    id: 'return-speak-word',
    src: returnSpeakWord,
    texts: ['请说 回家。', '请说 回家'],
  },
  {
    id: 'return-word-huijia',
    src: returnWordHuijia,
    texts: ['回家'],
  },
  {
    id: 'return-speak-sentence',
    src: returnSpeakSentence,
    texts: ['请说 小鸭回家了。', '请说 小鸭回家了'],
  },
  {
    id: 'return-speak-target-sentence',
    src: returnSpeakTargetSentence,
    texts: ['小鸭回家了。', '小鸭回家了'],
  },
  {
    id: 'return-result',
    src: returnResult,
    texts: ['太棒了！你已经认识回来的“回”字，还会读回家啦！'],
  },
]

export default voiceClips
