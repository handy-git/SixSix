import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { BreadLoaf } from './art/BreadLoaf'
import { PlayBackdrop } from './art/PlayBackdrop'
import { faceContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './face.css'

export const faceContent = assertLesson(rawContent)
export const faceHanzi = assertHanzi(rawHanzi, faceContent.char)
assertLessonMatchesHanzi(faceContent, faceHanzi)

const LearnScene = createLearnScene({ Art: BreadLoaf, artClassName: 'ss-face-learn-art' })

export const facePackage: LessonPackage = {
  order: 82,
  content: faceContent,
  hanzi: faceHanzi,
  art: {
    preview: BreadLoaf,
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

export default facePackage
