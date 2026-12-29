import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Horse } from './art/Horse'
import { PlayBackdrop } from './art/PlayBackdrop'
import { horseContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './horse.css'

export const horseContent = assertLesson(rawContent)
export const horseHanzi = assertHanzi(rawHanzi, horseContent.char)
assertLessonMatchesHanzi(horseContent, horseHanzi)

const LearnScene = createLearnScene({
  Art: Horse,
  artClassName: 'ss-horse-learn-horse',
  wrapperClassName: 'ss-horse-scene ss-horse-learn',
})

export const horsePackage: LessonPackage = {
  order: 33,
  content: horseContent,
  hanzi: horseHanzi,
  art: {
    preview: Horse,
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

export default horsePackage
