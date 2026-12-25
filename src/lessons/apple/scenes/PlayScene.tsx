import { useState } from 'react'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { Apple } from '../art/Apple'

/** 三只苹果在树冠上的位置：第一只（右侧最大、带光环）优先高亮 */
const PLAY_APPLES = [
  { left: '70%', top: '31%', big: true },
  { left: '31.5%', top: '33%', big: false },
  { left: '46.5%', top: '41.5%', big: false },
] as const

export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const taps = useStageValue(playStage, (s) => s.taps)
  const total = useStageValue(playStage, (s) => s.total)
  const [collected, setCollected] = useState<number[]>([])

  const apples = PLAY_APPLES.slice(0, total)
  const nextIndex = apples.findIndex((_, i) => !collected.includes(i))

  const pick = (index: number): void => {
    if (collected.includes(index) || taps >= total) return
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playTap' })
  }

  return (
    <>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
      </div>
      <div className="ss-play-counter" aria-live="polite">
        <span className="ss-play-counter-icon">
          <Apple detailed={false} />
        </span>
        <strong>
          {Math.min(taps, total)}/{total}
        </strong>
      </div>

      {apples.map((apple, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-play-apple"
            data-big={apple.big ? 'true' : 'false'}
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: apple.left, top: apple.top }}
            aria-label={`苹果 ${i + 1}`}
            onClick={() => pick(i)}
          >
            {nextIndex === i && <span className="ss-play-apple-ring" aria-hidden />}
            <Apple />
          </button>
        )
      })}

      <Fox pose="look" className="ss-lesson-fox ss-play-fox" />
    </>
  )
}
