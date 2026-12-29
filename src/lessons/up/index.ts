import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { Rocket } from './art/Rocket'
import { upContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './up.css'

export const upContent = assertLesson(rawContent)
export const upHanzi = assertHanzi(rawHanzi, upContent.char)
assertLessonMatchesHanzi(upContent, upHanzi)

const LearnScene = createLearnScene({
  Art: Rocket,
  artClassName: 'ss-up-learn-art',
  wrapperClassName: 'ss-up-scene ss-up-learn',
})

export const upPackage: LessonPackage = {
  order: 8,
  content: upContent,
  hanzi: upHanzi,
  art: {
    preview: Rocket,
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

export default upPackage
