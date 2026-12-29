import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Compare } from './art/Compare'
import { PlayBackdrop } from './art/PlayBackdrop'
import { compareContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './compare.css'

export const compareContent = assertLesson(rawContent)
export const compareHanzi = assertHanzi(rawHanzi, compareContent.char)
assertLessonMatchesHanzi(compareContent, compareHanzi)

const LearnScene = createLearnScene({ Art: Compare, artClassName: 'ss-compare-learn-art' })

export const comparePackage: LessonPackage = {
  order: 80,
  content: compareContent,
  hanzi: compareHanzi,
  art: {
    preview: Compare,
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

export default comparePackage
