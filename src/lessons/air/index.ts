import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Balloon } from './art/Balloon'
import { PlayBackdrop } from './art/PlayBackdrop'
import { airContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './air.css'

export const airContent = assertLesson(rawContent)
export const airHanzi = assertHanzi(rawHanzi, airContent.char)
assertLessonMatchesHanzi(airContent, airHanzi)

const LearnScene = createLearnScene({ Art: Balloon, artClassName: 'ss-air-learn-art' })

export const airPackage: LessonPackage = {
  order: 46,
  content: airContent,
  hanzi: airHanzi,
  art: {
    preview: Balloon,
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

export default airPackage
