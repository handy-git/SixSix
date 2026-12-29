import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { WaterDrop } from './art/WaterDrop'
import { waterContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { LearnScene } from './scenes/LearnScene'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './water.css'

export const waterContent = assertLesson(rawContent)
export const waterHanzi = assertHanzi(rawHanzi, waterContent.char)
assertLessonMatchesHanzi(waterContent, waterHanzi)

export const waterPackage: LessonPackage = {
  order: 1,
  content: waterContent,
  hanzi: waterHanzi,
  art: {
    preview: WaterDrop,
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

export default waterPackage