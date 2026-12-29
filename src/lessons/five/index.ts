import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { ButterflyRow } from './art/ButterflyRow'
import { PlayBackdrop } from './art/PlayBackdrop'
import { fiveContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './five.css'

export const fiveContent = assertLesson(rawContent)
export const fiveHanzi = assertHanzi(rawHanzi, fiveContent.char)
assertLessonMatchesHanzi(fiveContent, fiveHanzi)

const LearnScene = createLearnScene({
  Art: ButterflyRow,
  artClassName: 'ss-five-learn-art',
  wrapperClassName: 'ss-five-scene ss-five-learn',
})

export const fivePackage: LessonPackage = {
  order: 73,
  content: fiveContent,
  hanzi: fiveHanzi,
  art: {
    preview: ButterflyRow,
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

export default fivePackage
