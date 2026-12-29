import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { Sun } from './art/Sun'
import { outContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './out.css'

export const outContent = assertLesson(rawContent)
export const outHanzi = assertHanzi(rawHanzi, outContent.char)
assertLessonMatchesHanzi(outContent, outHanzi)

const LearnScene = createLearnScene({
  Art: Sun,
  artClassName: 'ss-out-learn-sun',
  wrapperClassName: 'ss-out-scene ss-out-learn',
})

export const outPackage: LessonPackage = {
  order: 35,
  content: outContent,
  hanzi: outHanzi,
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

export default outPackage
