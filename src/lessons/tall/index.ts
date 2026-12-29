import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { TallBuilding } from './art/TallBuilding'
import { tallContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './tall.css'

export const tallContent = assertLesson(rawContent)
export const tallHanzi = assertHanzi(rawHanzi, tallContent.char)
assertLessonMatchesHanzi(tallContent, tallHanzi)

const LearnScene = createLearnScene({
  Art: TallBuilding,
  artClassName: 'ss-tall-learn-art',
  wrapperClassName: 'ss-tall-scene ss-tall-learn',
})

export const tallPackage: LessonPackage = {
  order: 83,
  content: tallContent,
  hanzi: tallHanzi,
  art: {
    preview: TallBuilding,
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

export default tallPackage
