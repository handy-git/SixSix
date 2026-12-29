import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Ball } from '../art/Ball'
import { Racket } from '../art/Racket'

/** 三个皮球散在草地安全区：左右稍靠前，中间居中靠下，避开顶部计数器 */
const BALLS = [
  { left: '27%', top: '56%', label: '红皮球' },
  { left: '73%', top: '58%', label: '花皮球' },
  { left: '50%', top: '74%', label: '圆皮球' },
] as const

interface HitFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
}

/**
 * 玩：打球。
 * 点一点飞过来的皮球，小球拍把它打出去，皮球弹起飞出并撒出火花；
 * 三个都打出去后开心撒花庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<HitFx | null>(null)
  const [flying, setFlying] = useState<HitFx | null>(null)
  const [swing, setSwing] = useState<HitFx | null>(null)
  const fxTimer = useRef<number | null>(null)
  const swingTimer = useRef<number | null>(null)

  const balls = BALLS.slice(0, goal)
  const nextIndex = balls.findIndex((_, i) => !collected.includes(i))

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
      if (swingTimer.current) window.clearTimeout(swingTimer.current)
    },
    [],
  )

  const hitBall = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || done) return
    const ballRect = event.currentTarget.getBoundingClientRect()
    const x = ballRect.left + ballRect.width / 2
    const y = ballRect.top + ballRect.height / 2
    const fx: HitFx = {
      id: Date.now() + index,
      x,
      y,
      dx: x < window.innerWidth / 2 ? -120 : 120,
      dy: -160,
    }
    sfx.unlock()
    sfx.play('pop')
    setBurst(fx)
    setFlying(fx)
    setSwing(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 760)
    if (swingTimer.current) window.clearTimeout(swingTimer.current)
    swingTimer.current = window.setTimeout(() => setSwing(null), 520)
  }

  return (
    <div className="ss-hit-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍打球的提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-hit-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <Ball detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-hit-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      {balls.map((ball, i) => {
        const isCollected = collected.includes(i)
        const next = nextIndex === i && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-hit-play-ball"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            style={{ left: ball.left, top: ball.top, '--ball-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 个${ball.label}，点一下把它打飞`}
            onClick={(e) => hitBall(i, e)}
          >
            {next && <span className="ss-hit-play-ball-ring" aria-hidden />}
            <Ball />
          </button>
        )
      })}

      {swing && (
        <span
          className="ss-hit-play-racket"
          style={{ left: swing.x, top: swing.y } as CSSProperties}
          aria-hidden
        >
          <Racket />
        </span>
      )}

      {burst && (
        <span className="ss-hit-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {flying && (
        <span
          className="ss-hit-play-fly"
          style={{
            left: flying.x,
            top: flying.y,
            '--fly-dx': `${flying.dx}px`,
            '--fly-dy': `${flying.dy}px`,
          } as CSSProperties}
          aria-hidden
        >
          <Ball detailed={false} />
        </span>
      )}

      {done && (
        <span className="ss-hit-play-celebrate" aria-live="polite">
          <span className="ss-hit-play-celebrate-text">皮球都打飞啦！记住「打」</span>
          <span className="ss-hit-play-confetti" aria-hidden>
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
