import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Ball } from '../art/Ball'
import { Boy } from '../art/Boy'

/** 三个小皮球散在男孩周围：左右下各一个，留出男孩站立的位置 */
const BALLS = [
  { left: '24%', top: '60%', label: '小皮球' },
  { left: '76%', top: '60%', label: '小皮球' },
  { left: '50%', top: '80%', label: '小皮球' },
] as const

interface PickFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
}

/**
 * 玩：小弟弟拍皮球。
 * 点一点散在草地上的小皮球，它就弹到男孩手里；每拍一下听一遍「男」，
 * 三个皮球都拍完，男孩举手撒花庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<PickFx | null>(null)
  const [flying, setFlying] = useState<PickFx | null>(null)
  const boyRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const balls = BALLS.slice(0, goal)
  const nextIndex = balls.findIndex((_, i) => !collected.includes(i))
  const done = steps >= goal

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pick = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || steps >= goal) return
    const ballRect = event.currentTarget.getBoundingClientRect()
    const boyRect = boyRef.current?.getBoundingClientRect()
    const x = ballRect.left + ballRect.width / 2
    const y = ballRect.top + ballRect.height / 2
    const fx: PickFx = {
      id: Date.now() + index,
      x,
      y,
      dx: boyRect ? boyRect.left + boyRect.width / 2 - x : 0,
      dy: boyRect ? boyRect.top + boyRect.height * 0.35 - y : 0,
    }
    setBurst(fx)
    setFlying(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 760)
  }

  return (
    <div className="ss-boy-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍拍皮球的提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-boy-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <Ball detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-boy-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <div className="ss-boy-play-boy" ref={boyRef}>
        <Boy mood={done ? 'happy' : 'look'} armPose={done ? 'up' : 'side'} />
      </div>

      {balls.map((ball, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-boy-play-ball"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: ball.left, top: ball.top, '--ball-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 个${ball.label}，点一下弹到小弟弟手里`}
            onClick={(e) => pick(i, e)}
          >
            {nextIndex === i && <span className="ss-boy-play-ball-ring" aria-hidden />}
            <Ball />
          </button>
        )
      })}

      {burst && (
        <span className="ss-boy-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {flying && (
        <span
          className="ss-boy-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          <Ball detailed={false} />
        </span>
      )}

      {done && (
        <span className="ss-boy-play-celebrate" aria-live="polite">
          <span className="ss-boy-play-celebrate-text">都拍到皮球啦！记住「男」</span>
          <span className="ss-boy-play-confetti" aria-hidden>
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
