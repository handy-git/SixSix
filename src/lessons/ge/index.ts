import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Fruit } from './art/Fruit'
import { PlayBackdrop } from './art/PlayBackdrop'
import { geContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './ge.css'

export const geContent = assertLesson(rawContent)
export const geHanzi = assertHanzi(rawHanzi, geContent.char)
assertLessonMatchesHanzi(geContent, geHanzi)

const LearnScene = createLearnScene({ Art: Fruit, artClassName: 'ss-ge-learn-art' })

export const gePackage: LessonPackage = {
  order: 5,
  content: geContent,
  hanzi: geHanzi,
  art: {
    preview: Fruit,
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

export default gePackage
