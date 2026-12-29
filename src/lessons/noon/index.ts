import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Clock } from './art/Clock'
import { PlayBackdrop } from './art/PlayBackdrop'
import { noonContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './noon.css'

export const noonContent = assertLesson(rawContent)
export const noonHanzi = assertHanzi(rawHanzi, noonContent.char)
assertLessonMatchesHanzi(noonContent, noonHanzi)

const LearnScene = createLearnScene({
  Art: Clock,
  artClassName: 'ss-noon-learn-art',
  wrapperClassName: 'ss-noon-scene ss-noon-learn',
})

export const noonPackage: LessonPackage = {
  order: 81,
  content: noonContent,
  hanzi: noonHanzi,
  art: {
    preview: Clock,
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

export default noonPackage
