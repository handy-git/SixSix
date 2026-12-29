import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Carrot } from '../art/Carrot'
import { Rabbit } from '../art/Rabbit'

/** 两根胡萝卜在草地上的位置：第一根在前、第二根在后 */
const PLAY_CARROTS = [
  { left: '30%', top: '63%' },
  { left: '43%', top: '72%' },
] as const

interface FlyFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
}

/**
 * 玩：把胡萝卜送给小兔。
 * 点一下草地上的胡萝卜，它就蹦到小兔面前的木盘上；送完两根，小兔开心地欢呼。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<FlyFx | null>(null)
  const [flying, setFlying] = useState<FlyFx | null>(null)
  const plateRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const carrots = PLAY_CARROTS.slice(0, goal)

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const deliver = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (done || collected.includes(index)) return
    const carrotRect = event.currentTarget.getBoundingClientRect()
    const plateRect = plateRef.current?.getBoundingClientRect()
    const x = carrotRect.left + carrotRect.width / 2
    const y = carrotRect.top + carrotRect.height / 2
    const fx: FlyFx = {
      id: Date.now() + index,
      x,
      y,
      dx: plateRect ? plateRect.left + plateRect.width / 2 - x : 0,
      dy: plateRect ? plateRect.top + plateRect.height / 2 - y : 0,
    }
    sfx.unlock()
    setBurst(fx)
    setFlying(fx)
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 780)
  }

  return (
    <div className="ss-two-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-two-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-two-play-speaker"
          aria-label="再听一遍送胡萝卜提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-two-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-two-play-counter-icon">
          <Carrot detailed={false} />
        </span>
        <strong key={steps} className="ss-two-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <Rabbit pose={done ? 'happy' : 'look'} className="ss-two-play-rabbit" />

      <div className="ss-two-play-plate-wrap" ref={plateRef}>
        <div className="ss-two-play-plate" aria-hidden>
          {collected.map((_, i) => (
            <span key={i} className="ss-two-play-plate-carrot" style={{ '--carrot-i': i } as CSSProperties}>
              <Carrot detailed={false} />
            </span>
          ))}
        </div>
      </div>

      {carrots.map((carrot, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-two-play-carrot"
            data-collected={isCollected ? 'true' : 'false'}
            style={{ left: carrot.left, top: carrot.top, '--carrot-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 根胡萝卜，送给小兔`}
            onClick={(e) => deliver(i, e)}
          >
            <Carrot />
          </button>
        )
      })}

      {burst && (
        <span className="ss-two-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={12} tone="gold" />
        </span>
      )}

      {flying && (
        <span
          className="ss-two-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          <Carrot detailed={false} />
        </span>
      )}

      {done && (
        <span className="ss-two-play-celebrate" aria-live="polite">
          <span className="ss-two-play-celebrate-text">两根胡萝卜都来啦！</span>
          <span className="ss-two-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
