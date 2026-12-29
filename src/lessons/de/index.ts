import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { DeBag } from './art/DeBag'
import { PlayBackdrop } from './art/PlayBackdrop'
import { deContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './de.css'

export const deContent = assertLesson(rawContent)
export const deHanzi = assertHanzi(rawHanzi, deContent.char)
assertLessonMatchesHanzi(deContent, deHanzi)

const LearnScene = createLearnScene({ Art: DeBag, artClassName: 'ss-de-learn-art' })

export const dePackage: LessonPackage = {
  order: 76,
  content: deContent,
  hanzi: deHanzi,
  art: {
    preview: DeBag,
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

export default dePackage
