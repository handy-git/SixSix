import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { JadePendant } from './art/JadePendant'
import { PlayBackdrop } from './art/PlayBackdrop'
import { jadeContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './jade.css'

export const jadeContent = assertLesson(rawContent)
export const jadeHanzi = assertHanzi(rawHanzi, jadeContent.char)
assertLessonMatchesHanzi(jadeContent, jadeHanzi)

const LearnScene = createLearnScene({ Art: JadePendant, artClassName: 'ss-jade-learn-art' })

export const jadePackage: LessonPackage = {
  order: 55,
  content: jadeContent,
  hanzi: jadeHanzi,
  art: {
    preview: JadePendant,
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

export default jadePackage
