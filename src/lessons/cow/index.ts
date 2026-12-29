import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Cow } from './art/Cow'
import { PlayBackdrop } from './art/PlayBackdrop'
import { cowContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './cow.css'

export const cowContent = assertLesson(rawContent)
export const cowHanzi = assertHanzi(rawHanzi, cowContent.char)
assertLessonMatchesHanzi(cowContent, cowHanzi)

const LearnScene = createLearnScene({
  Art: Cow,
  artClassName: 'ss-cow-learn-cow',
  wrapperClassName: 'ss-cow-scene ss-cow-learn',
})

export const cowPackage: LessonPackage = {
  order: 22,
  content: cowContent,
  hanzi: cowHanzi,
  art: {
    preview: Cow,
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

export default cowPackage
