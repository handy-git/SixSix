import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Boy } from './art/Boy'
import { PlayBackdrop } from './art/PlayBackdrop'
import { boyContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './boy.css'

export const boyContent = assertLesson(rawContent)
export const boyHanzi = assertHanzi(rawHanzi, boyContent.char)
assertLessonMatchesHanzi(boyContent, boyHanzi)

const LearnScene = createLearnScene({ Art: Boy, artClassName: 'ss-boy-learn-art' })

export const boyPackage: LessonPackage = {
  order: 69,
  content: boyContent,
  hanzi: boyHanzi,
  art: {
    preview: Boy,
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

export default boyPackage
