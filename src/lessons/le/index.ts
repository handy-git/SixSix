import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { BloomingFlower } from './art/BloomingFlower'
import { PlayBackdrop } from './art/PlayBackdrop'
import { leContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './le.css'

export const leContent = assertLesson(rawContent)
export const leHanzi = assertHanzi(rawHanzi, leContent.char)
assertLessonMatchesHanzi(leContent, leHanzi)

const LearnScene = createLearnScene({
  Art: BloomingFlower,
  artClassName: 'ss-le-learn-art',
  wrapperClassName: 'ss-le-scene ss-le-learn',
})

export const lePackage: LessonPackage = {
  order: 53,
  content: leContent,
  hanzi: leHanzi,
  art: {
    preview: BloomingFlower,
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

export default lePackage
