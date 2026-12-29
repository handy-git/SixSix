import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Cloud } from './art/Cloud'
import { PlayBackdrop } from './art/PlayBackdrop'
import { cloudContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './cloud.css'

export const cloudContent = assertLesson(rawContent)
export const cloudHanzi = assertHanzi(rawHanzi, cloudContent.char)
assertLessonMatchesHanzi(cloudContent, cloudHanzi)

const LearnScene = createLearnScene({
  Art: Cloud,
  artClassName: 'ss-cloud-learn-art',
  wrapperClassName: 'ss-cloud-scene ss-cloud-learn',
})

export const cloudPackage: LessonPackage = {
  order: 50,
  content: cloudContent,
  hanzi: cloudHanzi,
  art: {
    preview: Cloud,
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

export default cloudPackage
