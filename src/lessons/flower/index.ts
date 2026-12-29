import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Flower } from './art/Flower'
import { PlayBackdrop } from './art/PlayBackdrop'
import { flowerContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './flower.css'

export const flowerContent = assertLesson(rawContent)
export const flowerHanzi = assertHanzi(rawHanzi, flowerContent.char)
assertLessonMatchesHanzi(flowerContent, flowerHanzi)

const LearnScene = createLearnScene({ Art: Flower, artClassName: 'ss-flower-learn-art' })

export const flowerPackage: LessonPackage = {
  order: 77,
  content: flowerContent,
  hanzi: flowerHanzi,
  art: {
    preview: Flower,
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

export default flowerPackage
