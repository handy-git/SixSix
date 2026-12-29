import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { FamilyRow } from './art/FamilyRow'
import { PlayBackdrop } from './art/PlayBackdrop'
import { personContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './person.css'

export const personContent = assertLesson(rawContent)
export const personHanzi = assertHanzi(rawHanzi, personContent.char)
assertLessonMatchesHanzi(personContent, personHanzi)

const LearnScene = createLearnScene({
  Art: FamilyRow,
  artClassName: 'ss-person-learn-art',
  wrapperClassName: 'ss-person-scene ss-person-learn',
})

export const personPackage: LessonPackage = {
  order: 4,
  content: personContent,
  hanzi: personHanzi,
  art: {
    preview: FamilyRow,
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

export default personPackage
