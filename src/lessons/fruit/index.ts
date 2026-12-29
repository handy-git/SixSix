import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Fruit } from './art/Fruit'
import { PlayBackdrop } from './art/PlayBackdrop'
import { fruitContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './fruit.css'

export const fruitContent = assertLesson(rawContent)
export const fruitHanzi = assertHanzi(rawHanzi, fruitContent.char)
assertLessonMatchesHanzi(fruitContent, fruitHanzi)

const LearnScene = createLearnScene({ Art: Fruit, artClassName: 'ss-fruit-learn-art' })

export const fruitPackage: LessonPackage = {
  order: 79,
  content: fruitContent,
  hanzi: fruitHanzi,
  art: {
    preview: Fruit,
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

export default fruitPackage
