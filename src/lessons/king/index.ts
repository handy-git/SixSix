import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { TigerKing } from './art/TigerKing'
import { kingContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './king.css'

export const kingContent = assertLesson(rawContent)
export const kingHanzi = assertHanzi(rawHanzi, kingContent.char)
assertLessonMatchesHanzi(kingContent, kingHanzi)

const LearnScene = createLearnScene({ Art: TigerKing, artClassName: 'ss-king-learn-art' })

export const kingPackage: LessonPackage = {
  order: 36,
  content: kingContent,
  hanzi: kingHanzi,
  art: {
    preview: TigerKing,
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

export default kingPackage
