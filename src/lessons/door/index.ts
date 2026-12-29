import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Door } from './art/Door'
import { PlayBackdrop } from './art/PlayBackdrop'
import { doorContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './door.css'

export const doorContent = assertLesson(rawContent)
export const doorHanzi = assertHanzi(rawHanzi, doorContent.char)
assertLessonMatchesHanzi(doorContent, doorHanzi)

const LearnScene = createLearnScene({
  Art: Door,
  artClassName: 'ss-door-learn-door',
  wrapperClassName: 'ss-door-scene ss-door-learn',
})

export const doorPackage: LessonPackage = {
  order: 16,
  content: doorContent,
  hanzi: doorHanzi,
  art: {
    preview: Door,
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

export default doorPackage
