import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { Tree } from './art/Tree'
import { woodContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './wood.css'

export const woodContent = assertLesson(rawContent)
export const woodHanzi = assertHanzi(rawHanzi, woodContent.char)
assertLessonMatchesHanzi(woodContent, woodHanzi)

const LearnScene = createLearnScene({
  Art: Tree,
  artClassName: 'ss-wood-learn-tree',
  wrapperClassName: 'ss-wood-scene ss-wood-learn',
})

export const woodPackage: LessonPackage = {
  order: 41,
  content: woodContent,
  hanzi: woodHanzi,
  art: {
    preview: Tree,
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

export default woodPackage
