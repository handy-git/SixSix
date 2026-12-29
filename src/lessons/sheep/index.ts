import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { Sheep } from './art/Sheep'
import { sheepContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './sheep.css'

export const sheepContent = assertLesson(rawContent)
export const sheepHanzi = assertHanzi(rawHanzi, sheepContent.char)
assertLessonMatchesHanzi(sheepContent, sheepHanzi)

const LearnScene = createLearnScene({ Art: Sheep, artClassName: 'ss-sheep-learn-art' })

export const sheepPackage: LessonPackage = {
  order: 19,
  content: sheepContent,
  hanzi: sheepHanzi,
  art: {
    preview: Sheep,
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

export default sheepPackage
