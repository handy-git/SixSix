import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Kite } from '../art/Kite'

/** 三只风筝散落在草地上：左右各留空，不挡小狐狸 */
const GROUND_KITES = [
  { left: '24%', top: '76%' },
  { left: '50%', top: '84%' },
  { left: '74%', top: '74%' },
] as const

/** 放飞后停靠的高空位置 */
const SKY_SLOTS = [
  { left: '24%', top: '26%' },
  { left: '50%', top: '18%' },
  { left: '74%', top: '28%' },
] as const

const KITE_COLORS = ['#ff8a5c', '#5cb8f0', '#7cc94f'] as const

interface DragInfo {
  kite: number
  x: number
  y: number
}

interface SparkFx {
  id: number
  index: number
}

/**
 * 玩：放风筝。
 * 把草地上的风筝拖向天空（轻点也能放飞），风筝飞上去停靠在高空；放飞三只后，风筝在蓝天上飘起来。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [drag, setDrag] = useState<DragInfo | null>(null)
  const [spark, setSpark] = useState<SparkFx | null>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ kite: number; startX: number; startY: number; moved: boolean } | null>(null)
  const lastTouchAt = useRef(0)
  const sparkTimer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    },
    [],
  )

  useEffect(() => {
    const el = sceneRef.current
    if (!el) return

    const overSky = (y: number): boolean => {
      const rect = el.getBoundingClientRect()
      // 拖到画面上半部分就算送进天空；贴在草地区域松手则放回地面
      return y < rect.top + rect.height * 0.62
    }
    const kiteFrom = (target: EventTarget | null): number | null => {
      const box = (target as Element | null)?.closest?.('[data-kite]') as HTMLElement | null
      const idx = box ? Number(box.getAttribute('data-kite')) : NaN
      return Number.isInteger(idx) ? idx : null
    }
    const launch = (kite: number): void => {
      if (done || collected.includes(kite)) return
      setCollected((prev) => (prev.includes(kite) ? prev : [...prev, kite]))
      setSpark({ id: Date.now() + kite, index: kite })
      if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
      sparkTimer.current = window.setTimeout(() => setSpark(null), 620)
      driver.dispatch({ type: 'playStep' })
    }
    const begin = (kite: number, x: number, y: number): void => {
      if (done || collected.includes(kite)) return
      sfx.unlock()
      dragRef.current = { kite, startX: x, startY: y, moved: false }
      setDrag({ kite, x, y })
    }
    const move = (x: number, y: number): void => {
      const info = dragRef.current
      if (!info) return
      if (!info.moved && Math.hypot(x - info.startX, y - info.startY) >= 8) info.moved = true
      setDrag({ kite: info.kite, x, y })
    }
    const finish = (y: number, cancelled: boolean): void => {
      const info = dragRef.current
      if (!info) return
      dragRef.current = null
      setDrag(null)
      if (cancelled) return
      // 拖到天空区域松手放飞；原地轻点一下也直接把风筝放上去
      if (info.moved ? overSky(y) : true) launch(info.kite)
    }

    const onTouchStart = (event: TouchEvent): void => {
      lastTouchAt.current = Date.now()
      if (event.touches.length !== 1) return
      const kite = kiteFrom(event.target)
      if (kite === null) return
      if (event.cancelable) event.preventDefault()
      const touch = event.touches[0]!
      begin(kite, touch.clientX, touch.clientY)
    }
    const onTouchMove = (event: TouchEvent): void => {
      if (!dragRef.current) return
      if (event.cancelable) event.preventDefault()
      const touch = event.touches[0]
      if (touch) move(touch.clientX, touch.clientY)
    }
    const onTouchEnd = (event: TouchEvent): void => {
      lastTouchAt.current = Date.now()
      if (!dragRef.current) return
      const touch = event.changedTouches[0]
      finish(touch ? touch.clientY : 0, false)
    }
    const onTouchCancel = (): void => {
      lastTouchAt.current = Date.now()
      finish(0, true)
    }
    const onMouseDown = (event: MouseEvent): void => {
      if (Date.now() - lastTouchAt.current < 800 || event.button !== 0) return
      const kite = kiteFrom(event.target)
      if (kite === null) return
      event.preventDefault()
      begin(kite, event.clientX, event.clientY)
    }
    const onMouseMove = (event: MouseEvent): void => {
      if (Date.now() - lastTouchAt.current < 800) return
      move(event.clientX, event.clientY)
    }
    const onMouseUp = (event: MouseEvent): void => {
      if (Date.now() - lastTouchAt.current < 800) return
      finish(event.clientY, false)
    }

    el.addEventListener('touchstart', onTouchStart, { passive: false })
    el.addEventListener('touchmove', onTouchMove, { passive: false })
    el.addEventListener('touchend', onTouchEnd)
    el.addEventListener('touchcancel', onTouchCancel)
    el.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    return () => {
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchmove', onTouchMove)
      el.removeEventListener('touchend', onTouchEnd)
      el.removeEventListener('touchcancel', onTouchCancel)
      el.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [done, collected, driver])

  const stepsDone = Math.min(steps, goal)

  return (
    <div className="ss-sky-play" data-complete={done ? 'true' : 'false'} ref={sceneRef}>
      <div className="ss-wood-banner ss-play-banner ss-sky-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-sky-play-speaker"
          aria-label="再听一遍放风筝提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-sky-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-sky-play-counter-icon">
          <Kite color="#ff8a5c" />
        </span>
        <strong key={stepsDone} className="ss-sky-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {/* 已经飞上天空的风筝 */}
      {collected.map((kite) => {
        const slot = SKY_SLOTS[kite] ?? SKY_SLOTS[0]!
        return (
          <span
            key={`sky-${kite}`}
            className="ss-sky-play-kite-sky"
            style={{ left: slot.left, top: slot.top, '--kite-delay': `${kite * 0.18}s` } as CSSProperties}
            aria-hidden
          >
            <Kite color={KITE_COLORS[kite]!} />
          </span>
        )
      })}

      {/* 草地上等待放飞的风筝 */}
      {GROUND_KITES.map((pos, i) => {
        const isCollected = collected.includes(i)
        const isDragging = drag?.kite === i
        if (isCollected) return null
        return (
          <button
            key={`ground-${i}`}
            type="button"
            className="ss-sky-play-kite"
            data-kite={i}
            data-dragging={isDragging ? 'true' : 'false'}
            style={{ left: pos.left, top: pos.top, '--kite-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 只风筝，拖向天空放飞`}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !done && !isCollected) {
                e.preventDefault()
                sfx.unlock()
                setCollected((prev) => (prev.includes(i) ? prev : [...prev, i]))
                setSpark({ id: Date.now() + i, index: i })
                if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
                sparkTimer.current = window.setTimeout(() => setSpark(null), 620)
                driver.dispatch({ type: 'playStep' })
              }
            }}
          >
            <Kite color={KITE_COLORS[i]!} />
          </button>
        )
      })}

      {!done && stepsDone === 0 && !drag && (
        <span className="ss-sky-play-hint" aria-hidden>
          <HandPointer size={54} />
        </span>
      )}

      {drag && (
        <span
          className="ss-sky-play-ghost"
          style={{ left: drag.x, top: drag.y }}
          aria-hidden
        >
          <Kite color={KITE_COLORS[drag.kite]!} />
        </span>
      )}

      {spark && GROUND_KITES[spark.index] && (
        <span
          className="ss-sky-play-spark"
          style={{ left: GROUND_KITES[spark.index]!.left, top: GROUND_KITES[spark.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={spark.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-sky-play-celebrate" aria-live="polite">
          <span className="ss-sky-play-celebrate-text">风筝飞上蓝天啦！</span>
          <span className="ss-sky-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
