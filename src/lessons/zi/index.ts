import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Seed } from './art/Seed'
import { PlayBackdrop } from './art/PlayBackdrop'
import { ziContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './zi.css'

export const ziContent = assertLesson(rawContent)
export const ziHanzi = assertHanzi(rawHanzi, ziContent.char)
assertLessonMatchesHanzi(ziContent, ziHanzi)

const LearnScene = createLearnScene({ Art: Seed, artClassName: 'ss-zi-learn-art' })

export const ziPackage: LessonPackage = {
  order: 37,
  content: ziContent,
  hanzi: ziHanzi,
  art: {
    preview: Seed,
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

export default ziPackage
