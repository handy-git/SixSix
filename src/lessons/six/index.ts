import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Bee } from './art/Bee'
import { PlayBackdrop } from './art/PlayBackdrop'
import { sixContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './six.css'

export const sixContent = assertLesson(rawContent)
export const sixHanzi = assertHanzi(rawHanzi, sixContent.char)
assertLessonMatchesHanzi(sixContent, sixHanzi)

const LearnScene = createLearnScene({
  Art: Bee,
  artClassName: 'ss-six-learn-art',
  wrapperClassName: 'ss-six-scene ss-six-learn',
})

export const sixPackage: LessonPackage = {
  order: 74,
  content: sixContent,
  hanzi: sixHanzi,
  art: {
    preview: Bee,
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

export default sixPackage
