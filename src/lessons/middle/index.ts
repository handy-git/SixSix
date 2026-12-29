import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { MiddleFrame } from './art/MiddleFrame'
import { PlayBackdrop } from './art/PlayBackdrop'
import { middleContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './middle.css'

export const middleContent = assertLesson(rawContent)
export const middleHanzi = assertHanzi(rawHanzi, middleContent.char)
assertLessonMatchesHanzi(middleContent, middleHanzi)

const LearnScene = createLearnScene({
  Art: MiddleFrame,
  artClassName: 'ss-middle-learn-art',
  wrapperClassName: 'ss-middle-scene ss-middle-learn',
})

export const middlePackage: LessonPackage = {
  order: 24,
  content: middleContent,
  hanzi: middleHanzi,
  art: {
    preview: MiddleFrame,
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

export default middlePackage
