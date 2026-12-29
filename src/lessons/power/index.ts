import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { Radish } from './art/Radish'
import { powerContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './power.css'

export const powerContent = assertLesson(rawContent)
export const powerHanzi = assertHanzi(rawHanzi, powerContent.char)
assertLessonMatchesHanzi(powerContent, powerHanzi)

const LearnScene = createLearnScene({
  Art: Radish,
  artClassName: 'ss-power-learn-art',
  wrapperClassName: 'ss-power-scene ss-power-learn',
})

export const powerPackage: LessonPackage = {
  order: 65,
  content: powerContent,
  hanzi: powerHanzi,
  art: {
    preview: Radish,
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

export default powerPackage
