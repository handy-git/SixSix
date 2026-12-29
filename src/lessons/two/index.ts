import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Carrot } from './art/Carrot'
import { PlayBackdrop } from './art/PlayBackdrop'
import { twoContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './two.css'

export const twoContent = assertLesson(rawContent)
export const twoHanzi = assertHanzi(rawHanzi, twoContent.char)
assertLessonMatchesHanzi(twoContent, twoHanzi)

const LearnScene = createLearnScene({
  Art: Carrot,
  artClassName: 'ss-two-learn-carrot',
  wrapperClassName: 'ss-two-scene ss-two-learn',
})

export const twoPackage: LessonPackage = {
  order: 2,
  content: twoContent,
  hanzi: twoHanzi,
  art: {
    preview: Carrot,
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

export default twoPackage
