import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { Star } from './art/Star'
import { oneContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './one.css'

export const oneContent = assertLesson(rawContent)
export const oneHanzi = assertHanzi(rawHanzi, oneContent.char)
assertLessonMatchesHanzi(oneContent, oneHanzi)

const LearnScene = createLearnScene({
  Art: Star,
  artClassName: 'ss-one-learn-star',
  wrapperClassName: 'ss-one-scene ss-one-learn',
})

export const onePackage: LessonPackage = {
  order: 1,
  content: oneContent,
  hanzi: oneHanzi,
  art: {
    preview: Star,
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

export default onePackage
