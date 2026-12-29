import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { OpenFlower } from './art/OpenFlower'
import { PlayBackdrop } from './art/PlayBackdrop'
import { openContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './open.css'

export const openContent = assertLesson(rawContent)
export const openHanzi = assertHanzi(rawHanzi, openContent.char)
assertLessonMatchesHanzi(openContent, openHanzi)

const LearnScene = createLearnScene({
  Art: OpenFlower,
  artClassName: 'ss-open-learn-flower',
  wrapperClassName: 'ss-open-scene ss-open-learn',
})

export const openPackage: LessonPackage = {
  order: 14,
  content: openContent,
  hanzi: openHanzi,
  art: {
    preview: OpenFlower,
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

export default openPackage
