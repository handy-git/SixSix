import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { RainDrop } from './art/RainDrop'
import { rainContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './rain.css'

export const rainContent = assertLesson(rawContent)
export const rainHanzi = assertHanzi(rawHanzi, rainContent.char)
assertLessonMatchesHanzi(rainContent, rainHanzi)

const LearnScene = createLearnScene({
  Art: RainDrop,
  artClassName: 'ss-rain-learn-drop',
  wrapperClassName: 'ss-rain-scene ss-rain-learn',
})

export const rainPackage: LessonPackage = {
  order: 11,
  content: rainContent,
  hanzi: rainHanzi,
  art: {
    preview: RainDrop,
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

export default rainPackage
