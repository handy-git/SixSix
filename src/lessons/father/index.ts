import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Father } from './art/Father'
import { PlayBackdrop } from './art/PlayBackdrop'
import { fatherContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './father.css'

export const fatherContent = assertLesson(rawContent)
export const fatherHanzi = assertHanzi(rawHanzi, fatherContent.char)
assertLessonMatchesHanzi(fatherContent, fatherHanzi)

const LearnScene = createLearnScene({
  Art: Father,
  artClassName: 'ss-father-learn-art',
  wrapperClassName: 'ss-father-scene ss-father-learn',
})

export const fatherPackage: LessonPackage = {
  order: 63,
  content: fatherContent,
  hanzi: fatherHanzi,
  art: {
    preview: Father,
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

export default fatherPackage
