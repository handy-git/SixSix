import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { Windmill } from './art/Windmill'
import { windContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './wind.css'

export const windContent = assertLesson(rawContent)
export const windHanzi = assertHanzi(rawHanzi, windContent.char)
assertLessonMatchesHanzi(windContent, windHanzi)

const LearnScene = createLearnScene({ Art: Windmill, artClassName: 'ss-wind-learn-art' })

export const windPackage: LessonPackage = {
  order: 25,
  content: windContent,
  hanzi: windHanzi,
  art: {
    preview: Windmill,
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

export default windPackage
