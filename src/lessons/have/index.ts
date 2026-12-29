import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Chest } from './art/Chest'
import { PlayBackdrop } from './art/PlayBackdrop'
import { haveContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './have.css'

export const haveContent = assertLesson(rawContent)
export const haveHanzi = assertHanzi(rawHanzi, haveContent.char)
assertLessonMatchesHanzi(haveContent, haveHanzi)

const LearnScene = createLearnScene({
  Art: Chest,
  artClassName: 'ss-have-learn-chest',
  wrapperClassName: 'ss-have-scene ss-have-learn',
})

export const havePackage: LessonPackage = {
  order: 21,
  content: haveContent,
  hanzi: haveHanzi,
  art: {
    preview: Chest,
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

export default havePackage
