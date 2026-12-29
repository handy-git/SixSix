import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { RainDrop } from './art/RainDrop'
import { downContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './down.css'

export const downContent = assertLesson(rawContent)
export const downHanzi = assertHanzi(rawHanzi, downContent.char)
assertLessonMatchesHanzi(downContent, downHanzi)

const LearnScene = createLearnScene({
  Art: RainDrop,
  artClassName: 'ss-down-learn-drop',
  wrapperClassName: 'ss-down-scene ss-down-learn',
})

export const downPackage: LessonPackage = {
  order: 9,
  content: downContent,
  hanzi: downHanzi,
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

export default downPackage
