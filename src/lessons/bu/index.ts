import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Bu } from './art/Bu'
import { PlayBackdrop } from './art/PlayBackdrop'
import { buContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './bu.css'

export const buContent = assertLesson(rawContent)
export const buHanzi = assertHanzi(rawHanzi, buContent.char)
assertLessonMatchesHanzi(buContent, buHanzi)

const LearnScene = createLearnScene({
  Art: Bu,
  artClassName: 'ss-bu-learn-art',
  wrapperClassName: 'ss-bu-scene ss-bu-learn',
})

export const buPackage: LessonPackage = {
  order: 66,
  content: buContent,
  hanzi: buHanzi,
  art: {
    preview: Bu,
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

export default buPackage
