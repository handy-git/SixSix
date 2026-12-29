import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Elephant } from './art/Elephant'
import { PlayBackdrop } from './art/PlayBackdrop'
import { bigContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './big.css'

export const bigContent = assertLesson(rawContent)
export const bigHanzi = assertHanzi(rawHanzi, bigContent.char)
assertLessonMatchesHanzi(bigContent, bigHanzi)

const LearnScene = createLearnScene({
  Art: Elephant,
  artClassName: 'ss-big-learn-elephant',
  wrapperClassName: 'ss-big-scene ss-big-learn',
})

export const bigPackage: LessonPackage = {
  order: 6,
  content: bigContent,
  hanzi: bigHanzi,
  art: {
    preview: Elephant,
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

export default bigPackage
