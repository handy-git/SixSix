import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Ball } from './art/Ball'
import { PlayBackdrop } from './art/PlayBackdrop'
import { hitContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './hit.css'

export const hitContent = assertLesson(rawContent)
export const hitHanzi = assertHanzi(rawHanzi, hitContent.char)
assertLessonMatchesHanzi(hitContent, hitHanzi)

const LearnScene = createLearnScene({ Art: Ball, artClassName: 'ss-hit-learn-art' })

export const hitPackage: LessonPackage = {
  order: 71,
  content: hitContent,
  hanzi: hitHanzi,
  art: {
    preview: Ball,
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

export default hitPackage
