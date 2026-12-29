import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { SwingSet } from './art/SwingSet'
import { thousandContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './thousand.css'

export const thousandContent = assertLesson(rawContent)
export const thousandHanzi = assertHanzi(rawHanzi, thousandContent.char)
assertLessonMatchesHanzi(thousandContent, thousandHanzi)

const LearnScene = createLearnScene({
  Art: SwingSet,
  artClassName: 'ss-thousand-learn-art',
  wrapperClassName: 'ss-thousand-scene ss-thousand-learn',
})

export const thousandPackage: LessonPackage = {
  order: 67,
  content: thousandContent,
  hanzi: thousandHanzi,
  art: {
    preview: SwingSet,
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

export default thousandPackage
