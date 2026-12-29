import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { MouthShape } from './art/MouthShape'
import { PlayBackdrop } from './art/PlayBackdrop'
import { mouthContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './mouth.css'

export const mouthContent = assertLesson(rawContent)
export const mouthHanzi = assertHanzi(rawHanzi, mouthContent.char)
assertLessonMatchesHanzi(mouthContent, mouthHanzi)

const LearnScene = createLearnScene({
  Art: MouthShape,
  artClassName: 'ss-mouth-learn-mouth',
  wrapperClassName: 'ss-mouth-scene ss-mouth-learn',
})

export const mouthPackage: LessonPackage = {
  order: 17,
  content: mouthContent,
  hanzi: mouthHanzi,
  art: {
    preview: MouthShape,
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

export default mouthPackage
