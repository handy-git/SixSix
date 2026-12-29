import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Moon } from './art/Moon'
import { PlayBackdrop } from './art/PlayBackdrop'
import { moonContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './moon.css'

export const moonContent = assertLesson(rawContent)
export const moonHanzi = assertHanzi(rawHanzi, moonContent.char)
assertLessonMatchesHanzi(moonContent, moonHanzi)

const LearnScene = createLearnScene({
  Art: Moon,
  artClassName: 'ss-moon-learn-moon',
  wrapperClassName: 'ss-moon-scene ss-moon-learn',
})

export const moonPackage: LessonPackage = {
  order: 18,
  content: moonContent,
  hanzi: moonHanzi,
  art: {
    preview: Moon,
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

export default moonPackage
