import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Girl } from './art/Girl'
import { PlayBackdrop } from './art/PlayBackdrop'
import { girlContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './girl.css'

export const girlContent = assertLesson(rawContent)
export const girlHanzi = assertHanzi(rawHanzi, girlContent.char)
assertLessonMatchesHanzi(girlContent, girlHanzi)

const LearnScene = createLearnScene({
  Art: Girl,
  artClassName: 'ss-girl-learn-girl',
  wrapperClassName: 'ss-girl-scene ss-girl-learn',
})

export const girlPackage: LessonPackage = {
  order: 39,
  content: girlContent,
  hanzi: girlHanzi,
  art: {
    preview: Girl,
    backdrops: { play: PlayBackdrop },
  },
  scenes: {
    play: PlayScene,
    learn: LearnScene,
    practice: PracticeScene,
    write: WriteScene,
    speak: SpeakScene,
    result: ResultScene,
  },
}

export default girlPackage
