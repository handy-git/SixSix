import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Pebble } from './art/Pebble'
import { PlayBackdrop } from './art/PlayBackdrop'
import { stoneContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './stone.css'

export const stoneContent = assertLesson(rawContent)
export const stoneHanzi = assertHanzi(rawHanzi, stoneContent.char)
assertLessonMatchesHanzi(stoneContent, stoneHanzi)

const LearnScene = createLearnScene({
  Art: Pebble,
  artClassName: 'ss-stone-learn-art',
  wrapperClassName: 'ss-stone-scene ss-stone-learn',
})

export const stonePackage: LessonPackage = {
  order: 52,
  content: stoneContent,
  hanzi: stoneHanzi,
  art: {
    preview: Pebble,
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

export default stonePackage
