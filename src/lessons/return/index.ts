import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Duckling } from './art/Duckling'
import { PlayBackdrop } from './art/PlayBackdrop'
import { returnContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './return.css'

export const returnContent = assertLesson(rawContent)
export const returnHanzi = assertHanzi(rawHanzi, returnContent.char)
assertLessonMatchesHanzi(returnContent, returnHanzi)

const LearnScene = createLearnScene({ Art: Duckling, artClassName: 'ss-return-learn-art' })

export const returnPackage: LessonPackage = {
  order: 57,
  content: returnContent,
  hanzi: returnHanzi,
  art: {
    preview: Duckling,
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

export default returnPackage
