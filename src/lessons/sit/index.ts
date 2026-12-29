import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { KidSit } from './art/KidSit'
import { PlayBackdrop } from './art/PlayBackdrop'
import { sitContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './sit.css'

export const sitContent = assertLesson(rawContent)
export const sitHanzi = assertHanzi(rawHanzi, sitContent.char)
assertLessonMatchesHanzi(sitContent, sitHanzi)

const LearnScene = createLearnScene({ Art: KidSit, artClassName: 'ss-sit-learn-art' })

export const sitPackage: LessonPackage = {
  order: 70,
  content: sitContent,
  hanzi: sitHanzi,
  art: {
    preview: KidSit,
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

export default sitPackage
