import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { BirdRow } from './art/BirdRow'
import { PlayBackdrop } from './art/PlayBackdrop'
import { threeContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './three.css'

export const threeContent = assertLesson(rawContent)
export const threeHanzi = assertHanzi(rawHanzi, threeContent.char)
assertLessonMatchesHanzi(threeContent, threeHanzi)

const LearnScene = createLearnScene({
  Art: BirdRow,
  artClassName: 'ss-three-learn-art',
  wrapperClassName: 'ss-three-scene ss-three-learn',
})

export const threePackage: LessonPackage = {
  order: 3,
  content: threeContent,
  hanzi: threeHanzi,
  art: {
    preview: BirdRow,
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

export default threePackage
