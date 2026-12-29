import { assertHanzi, assertLesson, assertLessonMatchesHanzi } from '@/content/validate'
import type { LessonPackage } from '@/lessons/types'
import { createLearnScene } from '@/screens/stages/LearnScene'
import { ResultScene } from '@/screens/stages/ResultScene'
import { SpeakScene } from '@/screens/stages/SpeakScene'
import { WriteScene } from '@/screens/stages/WriteScene'
import { Bird } from './art/Bird'
import { PlayBackdrop } from './art/PlayBackdrop'
import { birdContent as rawContent } from './content'
import rawHanzi from './hanzi.json'
import { PlayScene } from './scenes/PlayScene'
import { PracticeScene } from './scenes/PracticeScene'
import './bird.css'

export const birdContent = assertLesson(rawContent)
export const birdHanzi = assertHanzi(rawHanzi, birdContent.char)
assertLessonMatchesHanzi(birdContent, birdHanzi)

const LearnScene = createLearnScene({
  Art: Bird,
  artClassName: 'ss-bird-learn-art',
  wrapperClassName: 'ss-bird-scene ss-bird-learn',
})

export const birdPackage: LessonPackage = {
  order: 42,
  content: birdContent,
  hanzi: birdHanzi,
  art: {
    preview: Bird,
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

export default birdPackage
