import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { Umbrella } from './art/Umbrella'
import { umbrellaContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './umbrella.css'

export const umbrellaContent = assertLesson(rawContent)
export const umbrellaHanzi = assertHanzi(rawHanzi, umbrellaContent.char)
assertLessonMatchesHanzi(umbrellaContent, umbrellaHanzi)

const LearnScene = createLearnScene({
  Art: Umbrella,
  artClassName: 'ss-umbrella-learn-art',
  wrapperClassName: 'ss-umbrella-scene ss-umbrella-learn',
})

export const umbrellaPackage: LessonPackage = {
  order: 43,
  content: umbrellaContent,
  hanzi: umbrellaHanzi,
  art: {
    preview: Umbrella,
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

export default umbrellaPackage
