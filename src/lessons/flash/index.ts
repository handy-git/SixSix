import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Lightning } from './art/Lightning'
import { PlayBackdrop } from './art/PlayBackdrop'
import { flashContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './flash.css'

export const flashContent = assertLesson(rawContent)
export const flashHanzi = assertHanzi(rawHanzi, flashContent.char)
assertLessonMatchesHanzi(flashContent, flashHanzi)

const LearnScene = createLearnScene({
  Art: Lightning,
  artClassName: 'ss-flash-learn-art',
  wrapperClassName: 'ss-flash-scene ss-flash-learn',
})

export const flashPackage: LessonPackage = {
  order: 75,
  content: flashContent,
  hanzi: flashHanzi,
  art: {
    preview: Lightning,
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

export default flashPackage
