import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { MountainPeak } from './art/MountainPeak'
import { PlayBackdrop } from './art/PlayBackdrop'
import { mountainContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './mountain.css'

export const mountainContent = assertLesson(rawContent)
export const mountainHanzi = assertHanzi(rawHanzi, mountainContent.char)
assertLessonMatchesHanzi(mountainContent, mountainHanzi)

const LearnScene = createLearnScene({
  Art: MountainPeak,
  artClassName: 'ss-mountain-learn-art',
  wrapperClassName: 'ss-mountain-scene ss-mountain-learn',
})

export const mountainPackage: LessonPackage = {
  order: 7,
  content: mountainContent,
  hanzi: mountainHanzi,
  art: {
    preview: MountainPeak,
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

export default mountainPackage
