import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { DuoFlower } from './art/DuoFlower'
import { PlayBackdrop } from './art/PlayBackdrop'
import { duoContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './duo.css'

export const duoContent = assertLesson(rawContent)
export const duoHanzi = assertHanzi(rawHanzi, duoContent.char)
assertLessonMatchesHanzi(duoContent, duoHanzi)

const LearnScene = createLearnScene({ Art: DuoFlower, artClassName: 'ss-duo-learn-art' })

export const duoPackage: LessonPackage = {
  order: 78,
  content: duoContent,
  hanzi: duoHanzi,
  art: {
    preview: DuoFlower,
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

export default duoPackage
