import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Drum } from './art/Drum'
import { PlayBackdrop } from './art/PlayBackdrop'
import { fourContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './four.css'

export const fourContent = assertLesson(rawContent)
export const fourHanzi = assertHanzi(rawHanzi, fourContent.char)
assertLessonMatchesHanzi(fourContent, fourHanzi)

const LearnScene = createLearnScene({
  Art: Drum,
  artClassName: 'ss-four-learn-art',
  wrapperClassName: 'ss-four-scene ss-four-learn',
})

export const fourPackage: LessonPackage = {
  order: 72,
  content: fourContent,
  hanzi: fourHanzi,
  art: {
    preview: Drum,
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

export default fourPackage
