import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Bird } from './art/Bird'
import { PlayBackdrop } from './art/PlayBackdrop'
import { flyContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './fly.css'

export const flyContent = assertLesson(rawContent)
export const flyHanzi = assertHanzi(rawHanzi, flyContent.char)
assertLessonMatchesHanzi(flyContent, flyHanzi)

const LearnScene = createLearnScene({
  Art: Bird,
  artClassName: 'ss-fly-learn-art',
  wrapperClassName: 'ss-fly-scene ss-fly-learn',
})

export const flyPackage: LessonPackage = {
  order: 47,
  content: flyContent,
  hanzi: flyHanzi,
  art: {
    preview: Bird,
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

export default flyPackage
