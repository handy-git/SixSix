import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Bird } from './art/Bird'
import { PlayBackdrop } from './art/PlayBackdrop'
import { zhiContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './zhi.css'

export const zhiContent = assertLesson(rawContent)
export const zhiHanzi = assertHanzi(rawHanzi, zhiContent.char)
assertLessonMatchesHanzi(zhiContent, zhiHanzi)

const LearnScene = createLearnScene({ Art: Bird, artClassName: 'ss-zhi-learn-art' })

export const zhiPackage: LessonPackage = {
  order: 20,
  content: zhiContent,
  hanzi: zhiHanzi,
  art: {
    preview: Bird,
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

export default zhiPackage
