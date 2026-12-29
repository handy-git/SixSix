import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Handprint } from './art/Handprint'
import { PlayBackdrop } from './art/PlayBackdrop'
import { handContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './hand.css'

export const handContent = assertLesson(rawContent)
export const handHanzi = assertHanzi(rawHanzi, handContent.char)
assertLessonMatchesHanzi(handContent, handHanzi)

const LearnScene = createLearnScene({
  Art: Handprint,
  artClassName: 'ss-hand-learn-art',
  wrapperClassName: 'ss-hand-scene ss-hand-learn',
})

export const handPackage: LessonPackage = {
  order: 34,
  content: handContent,
  hanzi: handHanzi,
  art: {
    preview: Handprint,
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

export default handPackage
