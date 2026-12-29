import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { SoilMound } from './art/SoilMound'
import { soilContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './soil.css'

export const soilContent = assertLesson(rawContent)
export const soilHanzi = assertHanzi(rawHanzi, soilContent.char)
assertLessonMatchesHanzi(soilContent, soilHanzi)

const LearnScene = createLearnScene({
  Art: SoilMound,
  artClassName: 'ss-soil-learn-art',
  wrapperClassName: 'ss-soil-scene ss-soil-learn',
})

export const soilPackage: LessonPackage = {
  order: 28,
  content: soilContent,
  hanzi: soilHanzi,
  art: {
    preview: SoilMound,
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

export default soilPackage
