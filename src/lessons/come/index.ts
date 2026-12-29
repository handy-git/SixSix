import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { WelcomeGuest } from './art/WelcomeGuest'
import { comeContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './come.css'

export const comeContent = assertLesson(rawContent)
export const comeHanzi = assertHanzi(rawHanzi, comeContent.char)
assertLessonMatchesHanzi(comeContent, comeHanzi)

const LearnScene = createLearnScene({
  Art: WelcomeGuest,
  artClassName: 'ss-come-learn-art',
  wrapperClassName: 'ss-come-scene ss-come-learn',
})

export const comePackage: LessonPackage = {
  order: 54,
  content: comeContent,
  hanzi: comeHanzi,
  art: {
    preview: WelcomeGuest,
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

export default comePackage
