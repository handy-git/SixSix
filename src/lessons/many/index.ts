import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Flower } from './art/Flower'
import { PlayBackdrop } from './art/PlayBackdrop'
import { manyContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './many.css'

export const manyContent = assertLesson(rawContent)
export const manyHanzi = assertHanzi(rawHanzi, manyContent.char)
assertLessonMatchesHanzi(manyContent, manyHanzi)

const LearnScene = createLearnScene({
  Art: Flower,
  artClassName: 'ss-many-learn-flower',
  wrapperClassName: 'ss-many-scene ss-many-learn',
})

export const manyPackage: LessonPackage = {
  order: 58,
  content: manyContent,
  hanzi: manyHanzi,
  art: {
    preview: Flower,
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

export default manyPackage
