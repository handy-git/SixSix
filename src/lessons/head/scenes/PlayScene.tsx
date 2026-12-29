import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { AnimalHead } from '../art/AnimalHead'

/** 三只小动物坐在草地上：左右稍靠前，中间居中 */
const ANIMALS = [
  { left: '25%', top: '62%', variant: 0 as const },
  { left: '50%', top: '68%', variant: 1 as const },
  { left: '75%', top: '62%', variant: 2 as const },
]

interface BurstFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：小动物点点头。
 * 依次点一下草地上的小动物，它就低下头点一点、头顶小头发晃一晃；
 * 点满三只，小动物们一起点头欢呼。每点一次引擎自动朗读目标字「头」。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const burstTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)
  const nextIndex = ANIMALS.findIndex((_, i) => !collected.includes(i))

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const nod = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (done || collected.includes(index)) return
    sfx.unlock()
    const rect = event.currentTarget.getBoundingClientRect()
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    setBurst({ id: Date.now() + index, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    burstTimer.current = window.setTimeout(() => setBurst(null), 640)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-head-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-head-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-head-play-speaker"
          aria-label="再听一遍点头提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-head-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-head-play-counter-icon">
          <AnimalHead variant={0} detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-head-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {ANIMALS.map((animal, i) => {
        const isNodded = collected.includes(i)
        const isNext = i === nextIndex && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-head-play-animal"
            data-next={isNext ? 'true' : 'false'}
            data-nodded={isNodded ? 'true' : 'false'}
            disabled={done || !isNext}
            style={{ left: animal.left, top: animal.top, '--animal-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={isNext ? `第 ${i + 1} 只小动物，点一下点点头` : `第 ${i + 1} 只小动物`}
            onClick={(e) => nod(i, e)}
          >
            {isNext && <span className="ss-head-play-animal-ring" aria-hidden />}
            <span className="ss-head-play-animal-head">
              <AnimalHead variant={animal.variant} />
            </span>
          </button>
        )
      })}

      {burst && (
        <span className="ss-head-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={12} tone="white" />
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />

      {done && (
        <span className="ss-head-play-celebrate" aria-live="polite">
          <span className="ss-head-play-celebrate-text">都点头啦！记住「头」</span>
          <span className="ss-head-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
