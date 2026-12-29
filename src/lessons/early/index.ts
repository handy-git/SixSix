import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { earlyContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { MorningSun } from './art/MorningSun'
import { PlayBackdrop } from './art/PlayBackdrop'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './early.css'

export const earlyContent = assertLesson(rawContent)
export const earlyHanzi = assertHanzi(rawHanzi, earlyContent.char)
assertLessonMatchesHanzi(earlyContent, earlyHanzi)

const LearnScene = createLearnScene({
  Art: MorningSun,
  artClassName: 'ss-early-learn-art',
  wrapperClassName: 'ss-early-scene ss-early-learn',
})

export const earlyPackage: LessonPackage = {
  order: 61,
  content: earlyContent,
  hanzi: earlyHanzi,
  art: {
    preview: MorningSun,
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

export default earlyPackage
