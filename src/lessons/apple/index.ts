import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Apple } from './art/Apple'
import { PlayBackdrop } from './art/PlayBackdrop'
import { appleContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { LearnScene } from './scenes/LearnScene'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './apple.css'

export const appleContent = assertLesson(rawContent)
export const appleHanzi = assertHanzi(rawHanzi, appleContent.char)
assertLessonMatchesHanzi(appleContent, appleHanzi)

export const applePackage: LessonPackage = {
  order: 2,
  content: appleContent,
  hanzi: appleHanzi,
  art: {
    preview: Apple,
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

export default applePackage