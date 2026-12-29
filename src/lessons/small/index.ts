import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Kitten } from './art/Kitten'
import { PlayBackdrop } from './art/PlayBackdrop'
import { smallContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './small.css'

export const smallContent = assertLesson(rawContent)
export const smallHanzi = assertHanzi(rawHanzi, smallContent.char)
assertLessonMatchesHanzi(smallContent, smallHanzi)

const LearnScene = createLearnScene({
  Art: Kitten,
  artClassName: 'ss-small-learn-kitten',
  wrapperClassName: 'ss-small-scene ss-small-learn',
})

export const smallPackage: LessonPackage = {
  order: 10,
  content: smallContent,
  hanzi: smallHanzi,
  art: {
    preview: Kitten,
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

export default smallPackage
