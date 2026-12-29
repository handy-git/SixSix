import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Bug } from '../art/Bug'
import { Frog } from '../art/Frog'
import { RiceField } from '../art/RiceField'

/** 三只小害虫趴在田里的位置：分散在田埂上下，不挡青蛙 */
const BUGS = [
  { left: '46%', top: '56%' },
  { left: '64%', top: '70%' },
  { left: '78%', top: '52%' },
] as const

interface CatchFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：稻田捉虫。
 * 点掉田里的三只小害虫（轻点即捉走），每捉一只田里少一只虫，捉完后小青蛙开心地守着绿油油的稻田。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<CatchFx | null>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const bugs = BUGS.slice(0, goal)
  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const catchBug = (index: number, target: EventTarget | null): void => {
    if (done || collected.includes(index)) return
    sfx.unlock()
    sfx.play('pop')
    const box = (target as Element | null)?.closest?.('[data-bug]') as HTMLElement | null
    const rect = box?.getBoundingClientRect()
    if (rect) {
      setBurst({ id: Date.now() + index, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
    }
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setBurst(null), 620)
  }

  return (
    <div className="ss-field-play" data-complete={done ? 'true' : 'false'} ref={sceneRef}>
      <div className="ss-wood-banner ss-play-banner ss-field-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-field-play-speaker"
          aria-label="再听一遍捉虫提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-field-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-field-play-counter-icon">
          <RiceField detailed={false} />
        </span>
        <strong key={steps} className="ss-field-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <Frog pose={done ? 'happy' : 'look'} className="ss-field-play-frog" />

      {bugs.map((bug, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-field-play-bug"
            data-bug={i}
            data-collected={isCollected ? 'true' : 'false'}
            style={{ left: bug.left, top: bug.top, '--bug-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 只小害虫，点一点把它捉走`}
            onClick={(e) => catchBug(i, e.currentTarget)}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !done && !isCollected) {
                e.preventDefault()
                catchBug(i, e.currentTarget)
              }
            }}
          >
            <Bug />
          </button>
        )
      })}

      {!done && steps === 0 && (
        <span className="ss-field-play-hint" aria-hidden>
          <HandPointer size={54} />
        </span>
      )}

      {burst && (
        <span className="ss-field-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-field-play-celebrate" aria-live="polite">
          <span className="ss-field-play-celebrate-text">害虫捉光啦！</span>
          <span className="ss-field-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
