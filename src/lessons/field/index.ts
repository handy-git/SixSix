import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { PlayBackdrop } from './art/PlayBackdrop'
import { RiceField } from './art/RiceField'
import { fieldContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './field.css'

export const fieldContent = assertLesson(rawContent)
export const fieldHanzi = assertHanzi(rawHanzi, fieldContent.char)
assertLessonMatchesHanzi(fieldContent, fieldHanzi)

const LearnScene = createLearnScene({
  Art: RiceField,
  artClassName: 'ss-field-learn-art',
  wrapperClassName: 'ss-field-scene ss-field-learn',
})

export const fieldPackage: LessonPackage = {
  order: 27,
  content: fieldContent,
  hanzi: fieldHanzi,
  art: {
    preview: RiceField,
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

export default fieldPackage
