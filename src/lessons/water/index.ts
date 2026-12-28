import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { PlayBackdrop } from './art/PlayBackdrop'
import { WaterDrop } from './art/WaterDrop'
import { waterContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { LearnScene } from './scenes/LearnScene'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import { ResultScene } from './scenes/ResultScene'
import { SpeakScene } from './scenes/SpeakScene'
import { WriteScene } from './scenes/WriteScene'
import './water.css'

export const waterContent = assertLesson(rawContent)
export const waterHanzi = assertHanzi(rawHanzi, waterContent.char)
assertLessonMatchesHanzi(waterContent, waterHanzi)

export const waterPackage: LessonPackage = {
  order: 2,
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