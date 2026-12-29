import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Bug } from './art/Bug'
import { PlayBackdrop } from './art/PlayBackdrop'
import { insectContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './insect.css'

export const insectContent = assertLesson(rawContent)
export const insectHanzi = assertHanzi(rawHanzi, insectContent.char)
assertLessonMatchesHanzi(insectContent, insectHanzi)

const LearnScene = createLearnScene({
  Art: Bug,
  artClassName: 'ss-insect-learn-art',
  wrapperClassName: 'ss-insect-scene ss-insect-learn',
})

export const insectPackage: LessonPackage = {
  order: 48,
  content: insectContent,
  hanzi: insectHanzi,
  art: {
    preview: Bug,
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

export default insectPackage
