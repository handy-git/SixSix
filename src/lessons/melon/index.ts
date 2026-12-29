import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Melon } from './art/Melon'
import { PlayBackdrop } from './art/PlayBackdrop'
import { melonContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './melon.css'

export const melonContent = assertLesson(rawContent)
export const melonHanzi = assertHanzi(rawHanzi, melonContent.char)
assertLessonMatchesHanzi(melonContent, melonHanzi)

const LearnScene = createLearnScene({
  Art: Melon,
  artClassName: 'ss-melon-learn-art',
  wrapperClassName: 'ss-melon-scene ss-melon-learn',
})

export const melonPackage: LessonPackage = {
  order: 45,
  content: melonContent,
  hanzi: melonHanzi,
  art: {
    preview: Melon,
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

export default melonPackage
