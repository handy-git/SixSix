import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Bulb } from './art/Bulb'
import { PlayBackdrop } from './art/PlayBackdrop'
import { electricContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './electric.css'

export const electricContent = assertLesson(rawContent)
export const electricHanzi = assertHanzi(rawHanzi, electricContent.char)
assertLessonMatchesHanzi(electricContent, electricHanzi)

const LearnScene = createLearnScene({
  Art: Bulb,
  artClassName: 'ss-electric-learn-art',
  wrapperClassName: 'ss-electric-scene ss-electric-learn',
})

export const electricPackage: LessonPackage = {
  order: 51,
  content: electricContent,
  hanzi: electricHanzi,
  art: {
    preview: Bulb,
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

export default electricPackage
