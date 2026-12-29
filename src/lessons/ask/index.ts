import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { AskMark } from './art/AskMark'
import { PlayBackdrop } from './art/PlayBackdrop'
import { askContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './ask.css'

export const askContent = assertLesson(rawContent)
export const askHanzi = assertHanzi(rawHanzi, askContent.char)
assertLessonMatchesHanzi(askContent, askHanzi)

const LearnScene = createLearnScene({ Art: AskMark, artClassName: 'ss-ask-learn-mark' })

export const askPackage: LessonPackage = {
  order: 60,
  content: askContent,
  hanzi: askHanzi,
  art: {
    preview: AskMark,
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

export default askPackage
