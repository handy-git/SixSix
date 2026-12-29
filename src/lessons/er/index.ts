import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Child } from './art/Child'
import { PlayBackdrop } from './art/PlayBackdrop'
import { erContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './er.css'

export const erContent = assertLesson(rawContent)
export const erHanzi = assertHanzi(rawHanzi, erContent.char)
assertLessonMatchesHanzi(erContent, erHanzi)

const LearnScene = createLearnScene({ Art: Child, artClassName: 'ss-er-learn-art' })

export const erPackage: LessonPackage = {
  order: 38,
  content: erContent,
  hanzi: erHanzi,
  art: {
    preview: Child,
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

export default erPackage
