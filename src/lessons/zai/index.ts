import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { Rabbit } from './art/Rabbit'
import { zaiContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './zai.css'

export const zaiContent = assertLesson(rawContent)
export const zaiHanzi = assertHanzi(rawHanzi, zaiContent.char)
assertLessonMatchesHanzi(zaiContent, zaiHanzi)

const LearnScene = createLearnScene({
  Art: Rabbit,
  artClassName: 'ss-zai-learn-art',
  wrapperClassName: 'ss-zai-scene ss-zai-learn',
})

export const zaiPackage: LessonPackage = {
  order: 30,
  content: zaiContent,
  hanzi: zaiHanzi,
  art: {
    preview: Rabbit,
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

export default zaiPackage
