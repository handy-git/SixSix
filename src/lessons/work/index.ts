import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { Worker } from './art/Worker'
import { workContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './work.css'

export const workContent = assertLesson(rawContent)
export const workHanzi = assertHanzi(rawHanzi, workContent.char)
assertLessonMatchesHanzi(workContent, workHanzi)

const LearnScene = createLearnScene({ Art: Worker, artClassName: 'ss-work-learn-art' })

export const workPackage: LessonPackage = {
  order: 64,
  content: workContent,
  hanzi: workHanzi,
  art: {
    preview: Worker,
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

export default workPackage
