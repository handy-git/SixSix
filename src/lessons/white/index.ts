import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { WhiteCloud } from './art/WhiteCloud'
import { whiteContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './white.css'

export const whiteContent = assertLesson(rawContent)
export const whiteHanzi = assertHanzi(rawHanzi, whiteContent.char)
assertLessonMatchesHanzi(whiteContent, whiteHanzi)

const LearnScene = createLearnScene({
  Art: WhiteCloud,
  artClassName: 'ss-white-learn-art',
  wrapperClassName: 'ss-white-scene ss-white-learn',
})

export const whitePackage: LessonPackage = {
  order: 32,
  content: whiteContent,
  hanzi: whiteHanzi,
  art: {
    preview: WhiteCloud,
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

export default whitePackage
