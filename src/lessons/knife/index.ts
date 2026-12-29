import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Knife } from './art/Knife'
import { PlayBackdrop } from './art/PlayBackdrop'
import { knifeContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './knife.css'

export const knifeContent = assertLesson(rawContent)
export const knifeHanzi = assertHanzi(rawHanzi, knifeContent.char)
assertLessonMatchesHanzi(knifeContent, knifeHanzi)

const LearnScene = createLearnScene({ Art: Knife, artClassName: 'ss-knife-learn-art' })

export const knifePackage: LessonPackage = {
  order: 40,
  content: knifeContent,
  hanzi: knifeHanzi,
  art: {
    preview: Knife,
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

export default knifePackage
