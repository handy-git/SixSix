import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { BerryBowl } from './art/BerryBowl'
import { PlayBackdrop } from './art/PlayBackdrop'
import { fewContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './few.css'

export const fewContent = assertLesson(rawContent)
export const fewHanzi = assertHanzi(rawHanzi, fewContent.char)
assertLessonMatchesHanzi(fewContent, fewHanzi)

const LearnScene = createLearnScene({
  Art: BerryBowl,
  artClassName: 'ss-few-learn-bowl',
  wrapperClassName: 'ss-few-scene ss-few-learn',
})

export const fewPackage: LessonPackage = {
  order: 59,
  content: fewContent,
  hanzi: fewHanzi,
  art: {
    preview: BerryBowl,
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

export default fewPackage
