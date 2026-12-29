import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { Sky } from './art/Sky'
import { skyContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './sky.css'

export const skyContent = assertLesson(rawContent)
export const skyHanzi = assertHanzi(rawHanzi, skyContent.char)
assertLessonMatchesHanzi(skyContent, skyHanzi)

const LearnScene = createLearnScene({
  Art: Sky,
  artClassName: 'ss-sky-learn-art',
  wrapperClassName: 'ss-sky-scene ss-sky-learn',
})

export const skyPackage: LessonPackage = {
  order: 12,
  content: skyContent,
  hanzi: skyHanzi,
  art: {
    preview: Sky,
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

export default skyPackage
