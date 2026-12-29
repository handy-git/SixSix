import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Car } from '../art/Car'

/** 三个肥皂泡落在车身上的位置：左车门、右车门、车头盖（相对车身容器） */
const BUBBLES = [
  { left: '32%', top: '56%' },
  { left: '52%', top: '68%' },
  { left: '70%', top: '52%' },
] as const

interface PopFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：给小汽车洗澡。
 * 点掉车身上的三个肥皂泡，每破一个就溅起水花，三个都洗干净后小汽车亮闪闪地撒花。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<PopFx | null>(null)
  const fxTimer = useRef<number | null>(null)

  const bubbles = BUBBLES.slice(0, goal)
  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pop = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (done || collected.includes(index)) return
    sfx.unlock()
    const rect = event.currentTarget.getBoundingClientRect()
    setBurst({ id: Date.now() + index, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setBurst(null), 620)
  }

  return (
    <div className="ss-car-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-car-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-car-play-speaker"
          aria-label="再听一遍洗车提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-car-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-car-play-counter-icon">
          <Car detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-car-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <div className="ss-car-play-car-wrap">
        <Car className="ss-car-play-car" />
        {bubbles.map((bubble, i) => {
          const isCollected = collected.includes(i)
          return (
            <button
              key={i}
              type="button"
              className="ss-car-play-bubble"
              data-collected={isCollected ? 'true' : 'false'}
              style={{ left: bubble.left, top: bubble.top, '--bubble-delay': `${i * -0.7}s` } as CSSProperties}
              aria-label={`第 ${i + 1} 个肥皂泡，点破它洗车`}
              onClick={(e) => pop(i, e)}
            >
              <span className="ss-car-play-bubble-inner" aria-hidden>
                <i className="ss-car-play-bubble-shine" />
                <i className="ss-car-play-bubble-shine-small" />
              </span>
            </button>
          )
        })}
      </div>

      {burst && (
        <span className="ss-car-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-car-play-celebrate" aria-live="polite">
          <span className="ss-car-play-celebrate-text">洗干净啦！</span>
          <span className="ss-car-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />
    </div>
  )
}
