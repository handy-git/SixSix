import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { RiceBowl } from './art/RiceBowl'
import { PlayBackdrop } from './art/PlayBackdrop'
import { riceContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './rice.css'

export const riceContent = assertLesson(rawContent)
export const riceHanzi = assertHanzi(rawHanzi, riceContent.char)
assertLessonMatchesHanzi(riceContent, riceHanzi)

const LearnScene = createLearnScene({ Art: RiceBowl, artClassName: 'ss-rice-learn-art' })

export const ricePackage: LessonPackage = {
  order: 49,
  content: riceContent,
  hanzi: riceHanzi,
  art: {
    preview: RiceBowl,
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

export default ricePackage
