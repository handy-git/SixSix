import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { AnimalHead } from './art/AnimalHead'
import { PlayBackdrop } from './art/PlayBackdrop'
import { headContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './head.css'

export const headContent = assertLesson(rawContent)
export const headHanzi = assertHanzi(rawHanzi, headContent.char)
assertLessonMatchesHanzi(headContent, headHanzi)

const LearnScene = createLearnScene({ Art: AnimalHead, artClassName: 'ss-head-learn-head' })

export const headPackage: LessonPackage = {
  order: 26,
  content: headContent,
  hanzi: headHanzi,
  art: {
    preview: AnimalHead,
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

export default headPackage
