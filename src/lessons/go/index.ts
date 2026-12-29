import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Backpack } from './art/Backpack'
import { PlayBackdrop } from './art/PlayBackdrop'
import { goContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './go.css'

export const goContent = assertLesson(rawContent)
export const goHanzi = assertHanzi(rawHanzi, goContent.char)
assertLessonMatchesHanzi(goContent, goHanzi)

const LearnScene = createLearnScene({ Art: Backpack, artClassName: 'ss-go-learn-art' })

export const goPackage: LessonPackage = {
  order: 56,
  content: goContent,
  hanzi: goHanzi,
  art: {
    preview: Backpack,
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

export default goPackage
