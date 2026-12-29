import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Car } from './art/Car'
import { PlayBackdrop } from './art/PlayBackdrop'
import { carContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './car.css'

export const carContent = assertLesson(rawContent)
export const carHanzi = assertHanzi(rawHanzi, carContent.char)
assertLessonMatchesHanzi(carContent, carHanzi)

const LearnScene = createLearnScene({
  Art: Car,
  artClassName: 'ss-car-learn-art',
  wrapperClassName: 'ss-car-scene ss-car-learn',
})

export const carPackage: LessonPackage = {
  order: 13,
  content: carContent,
  hanzi: carHanzi,
  art: {
    preview: Car,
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

export default carPackage
