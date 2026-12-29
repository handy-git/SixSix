import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Flame } from './art/Flame'
import { PlayBackdrop } from './art/PlayBackdrop'
import { fireContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './fire.css'

export const fireContent = assertLesson(rawContent)
export const fireHanzi = assertHanzi(rawHanzi, fireContent.char)
assertLessonMatchesHanzi(fireContent, fireHanzi)

const LearnScene = createLearnScene({
  Art: Flame,
  artClassName: 'ss-fire-learn-flame',
  wrapperClassName: 'ss-fire-scene ss-fire-learn',
})

export const firePackage: LessonPackage = {
  order: 15,
  content: fireContent,
  hanzi: fireHanzi,
  art: {
    preview: Flame,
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

export default firePackage
