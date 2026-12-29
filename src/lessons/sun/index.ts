import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Sun } from './art/Sun'
import { PlayBackdrop } from './art/PlayBackdrop'
import { sunContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './sun.css'

export const sunContent = assertLesson(rawContent)
export const sunHanzi = assertHanzi(rawHanzi, sunContent.char)
assertLessonMatchesHanzi(sunContent, sunHanzi)

const LearnScene = createLearnScene({
  Art: Sun,
  artClassName: 'ss-sun-learn-art',
  wrapperClassName: 'ss-sun-scene ss-sun-learn',
})

export const sunPackage: LessonPackage = {
  order: 31,
  content: sunContent,
  hanzi: sunHanzi,
  art: {
    preview: Sun,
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

export default sunPackage
