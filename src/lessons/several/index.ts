import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { FruitBowl } from './art/FruitBowl'
import { PlayBackdrop } from './art/PlayBackdrop'
import { severalContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './several.css'

export const severalContent = assertLesson(rawContent)
export const severalHanzi = assertHanzi(rawHanzi, severalContent.char)
assertLessonMatchesHanzi(severalContent, severalHanzi)

const LearnScene = createLearnScene({ Art: FruitBowl, artClassName: 'ss-several-learn-art' })

export const severalPackage: LessonPackage = {
  order: 68,
  content: severalContent,
  hanzi: severalHanzi,
  art: {
    preview: FruitBowl,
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

export default severalPackage
