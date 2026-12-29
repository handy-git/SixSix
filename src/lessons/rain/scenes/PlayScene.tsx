import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { RainDrop } from '../art/RainDrop'
import { Umbrella } from '../art/Umbrella'

/** 三滴雨滴从云里落下的位置：左右错开，悬在小伞上方 */
const DROPS = [
  { left: '40%', top: '27%', delay: 0 },
  { left: '60%', top: '33%', delay: -1.1 },
  { left: '50%', top: '22%', delay: -2.2 },
] as const

interface CatchFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
}

/**
 * 玩：撑伞接雨滴。
 * 点一点从厚云里落下来的小雨滴，雨滴就飞到小伞上被接住；接满三滴，雨停天晴，小狐狸开心喝彩。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<CatchFx | null>(null)
  const [flying, setFlying] = useState<CatchFx | null>(null)
  const umbrellaRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const drops = DROPS.slice(0, goal)
  const nextIndex = drops.findIndex((_, i) => !collected.includes(i))

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const catchDrop = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || done) return
    const dropRect = event.currentTarget.getBoundingClientRect()
    const umbrellaRect = umbrellaRef.current?.getBoundingClientRect()
    const x = dropRect.left + dropRect.width / 2
    const y = dropRect.top + dropRect.height / 2
    const fx: CatchFx = {
      id: Date.now() + index,
      x,
      y,
      dx: umbrellaRect ? umbrellaRect.left + umbrellaRect.width / 2 - x : 0,
      dy: umbrellaRect ? umbrellaRect.top + umbrellaRect.height / 2 - y : 0,
    }
    sfx.unlock()
    setBurst(fx)
    setFlying(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 760)
  }

  return (
    <div className="ss-rain-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-rain-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-rain-play-speaker"
          aria-label="再听一遍接雨滴提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-rain-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-rain-play-counter-icon">
          <RainDrop detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-rain-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      {/* 落雨的厚云 */}
      <div className="ss-rain-play-cloud" aria-hidden>
        <span className="ss-rain-play-cloud-body" />
        <span className="ss-rain-play-cloud-body ss-rain-play-cloud-body--alt" />
      </div>

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox ss-rain-play-fox" />

      <div className="ss-rain-play-umbrella" ref={umbrellaRef}>
        <Umbrella />
      </div>

      {!done && nextIndex === 0 && (
        <span className="ss-rain-play-hint" aria-hidden>
          <HandPointer size={54} />
        </span>
      )}

      {drops.map((drop, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-rain-play-drop"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: drop.left, top: drop.top, '--fall-delay': `${drop.delay}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 滴雨滴，点一下接到小伞上`}
            onClick={(e) => catchDrop(i, e)}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !done && !isCollected) {
                e.preventDefault()
                const rect = e.currentTarget.getBoundingClientRect()
                catchDrop(i, {
                  currentTarget: e.currentTarget,
                  clientX: rect.left + rect.width / 2,
                  clientY: rect.top + rect.height / 2,
                } as MouseEvent<HTMLButtonElement>)
              }
            }}
          >
            <RainDrop />
          </button>
        )
      })}

      {burst && (
        <span className="ss-rain-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={12} tone="white" />
        </span>
      )}

      {flying && (
        <span
          className="ss-rain-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          <RainDrop detailed={false} />
        </span>
      )}

      {done && (
        <span className="ss-rain-play-celebrate" aria-live="polite">
          <span className="ss-rain-play-celebrate-text">接满雨滴啦！</span>
          <span className="ss-rain-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
