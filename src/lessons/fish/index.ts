import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Fish } from './art/Fish'
import { PlayBackdrop } from './art/PlayBackdrop'
import { fishContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './fish.css'

export const fishContent = assertLesson(rawContent)
export const fishHanzi = assertHanzi(rawHanzi, fishContent.char)
assertLessonMatchesHanzi(fishContent, fishHanzi)

const LearnScene = createLearnScene({
  Art: Fish,
  artClassName: 'ss-fish-learn-fish',
  wrapperClassName: 'ss-fish-scene ss-fish-learn',
})

export const fishPackage: LessonPackage = {
  order: 44,
  content: fishContent,
  hanzi: fishHanzi,
  art: {
    preview: Fish,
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

export default fishPackage
