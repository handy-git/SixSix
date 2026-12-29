import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { ToyBox } from './art/ToyBox'
import { insideContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './inside.css'

export const insideContent = assertLesson(rawContent)
export const insideHanzi = assertHanzi(rawHanzi, insideContent.char)
assertLessonMatchesHanzi(insideContent, insideHanzi)

const LearnScene = createLearnScene({ Art: ToyBox, artClassName: 'ss-inside-learn-art' })

export const insidePackage: LessonPackage = {
  order: 29,
  content: insideContent,
  hanzi: insideHanzi,
  art: {
    preview: ToyBox,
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

export default insidePackage
