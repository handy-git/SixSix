import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { Squirrel } from './art/Squirrel'
import { baContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './ba.css'

export const baContent = assertLesson(rawContent)
export const baHanzi = assertHanzi(rawHanzi, baContent.char)
assertLessonMatchesHanzi(baContent, baHanzi)

const LearnScene = createLearnScene({
  Art: Squirrel,
  artClassName: 'ss-ba-learn-art',
  wrapperClassName: 'ss-ba-scene ss-ba-learn',
})

export const baPackage: LessonPackage = {
  order: 62,
  content: baContent,
  hanzi: baHanzi,
  art: {
    preview: Squirrel,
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

export default baPackage
