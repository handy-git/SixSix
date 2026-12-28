import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Bottle } from '../art/Bottle'
import { Crow } from '../art/Crow'
import { Stone } from '../art/Stone'

/** 三颗石子散在河滩上：左右各留空，不挡瓶口 */
const STONES = [
  { left: '36%', top: '62%' },
  { left: '45.5%', top: '80%' },
  { left: '80%', top: '74%' },
] as const

interface DragInfo {
  stone: number
  x: number
  y: number
  over: boolean
}

interface SplashFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：乌鸦喝水。
 * 把河滩上的石子拖进玻璃瓶（轻点石子也会丢进去），每丢一颗水位涨一格，涨满三格水就升到瓶口，乌鸦喝到水。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [drag, setDrag] = useState<DragInfo | null>(null)
  const [splash, setSplash] = useState<SplashFx | null>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ stone: number; startX: number; startY: number; moved: boolean } | null>(null)
  const lastTouchAt = useRef(0)

  const waterLevel = 0.16 + (Math.min(steps, goal) / Math.max(1, goal)) * 0.8

  useEffect(() => {
    const el = sceneRef.current
    if (!el) return

    const overBottle = (x: number, y: number): boolean => {
      const bottle = el.querySelector('.ss-water-play-bottle')
      if (!bottle) return false
      const rect = bottle.getBoundingClientRect()
      // 放宽一圈：手指盖住瓶口时也能稳稳丢进去
      const pad = Math.max(30, rect.width * 0.22)
      return x >= rect.left - pad && x <= rect.right + pad && y >= rect.top - pad && y <= rect.bottom + pad
    }
    const stoneFrom = (target: EventTarget | null): number | null => {
      const box = (target as Element | null)?.closest?.('[data-stone]') as HTMLElement | null
      const idx = box ? Number(box.getAttribute('data-stone')) : NaN
      return Number.isInteger(idx) ? idx : null
    }
    const drop = (stone: number): void => {
      if (done || collected.includes(stone)) return
      setCollected((prev) => (prev.includes(stone) ? prev : [...prev, stone]))
      const bottle = el.querySelector('.ss-water-play-bottle')
      if (bottle) {
        const rect = bottle.getBoundingClientRect()
        setSplash({ id: Date.now(), x: rect.left + rect.width / 2, y: rect.top + rect.height * 0.08 })
      }
      driver.dispatch({ type: 'playStep' })
    }
    const begin = (stone: number, x: number, y: number): void => {
      if (done || collected.includes(stone)) return
      sfx.unlock()
      dragRef.current = { stone, startX: x, startY: y, moved: false }
      setDrag({ stone, x, y, over: overBottle(x, y) })
    }
    const move = (x: number, y: number): void => {
      const info = dragRef.current
      if (!info) return
      if (!info.moved && Math.hypot(x - info.startX, y - info.startY) >= 8) info.moved = true
      setDrag({ stone: info.stone, x, y, over: overBottle(x, y) })
    }
    const finish = (x: number, y: number, cancelled: boolean): void => {
      const info = dragRef.current
      if (!info) return
      dragRef.current = null
      setDrag(null)
      if (cancelled) return
      // 拖到瓶子上，或者原地轻点一下石子，都能把石子丢进瓶子；拖到别处松手就放回河滩
      if (info.moved ? overBottle(x, y) : true) drop(info.stone)
    }

    const onTouchStart = (event: TouchEvent): void => {
      lastTouchAt.current = Date.now()
      if (event.touches.length !== 1) return
      const stone = stoneFrom(event.target)
      if (stone === null) return
      if (event.cancelable) event.preventDefault()
      const touch = event.touches[0]!
      begin(stone, touch.clientX, touch.clientY)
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
      finish(touch ? touch.clientX : 0, touch ? touch.clientY : 0, false)
    }
    const onTouchCancel = (): void => {
      lastTouchAt.current = Date.now()
      finish(0, 0, true)
    }
    const onMouseDown = (event: MouseEvent): void => {
      if (Date.now() - lastTouchAt.current < 800 || event.button !== 0) return
      const stone = stoneFrom(event.target)
      if (stone === null) return
      event.preventDefault()
      begin(stone, event.clientX, event.clientY)
    }
    const onMouseMove = (event: MouseEvent): void => {
      if (Date.now() - lastTouchAt.current < 800) return
      move(event.clientX, event.clientY)
    }
    const onMouseUp = (event: MouseEvent): void => {
      if (Date.now() - lastTouchAt.current < 800) return
      finish(event.clientX, event.clientY, false)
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

  return (
    <div className="ss-water-play" data-complete={done ? 'true' : 'false'} ref={sceneRef}>
      <div className="ss-wood-banner ss-play-banner ss-water-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-water-play-speaker"
          aria-label="再听一遍乌鸦喝水提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-water-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-water-play-counter-icon">
          <Stone />
        </span>
        <strong key={steps} className="ss-water-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <Crow pose={done ? 'happy' : 'look'} className="ss-water-play-crow" />

      <div className="ss-water-play-bottle-wrap">
        <Bottle className="ss-water-play-bottle" level={waterLevel} />
      </div>
      {!done && steps === 0 && !drag && (
        <span className="ss-water-play-hint" aria-hidden>
          <HandPointer size={54} />
        </span>
      )}

      {STONES.map((stone, i) => {
        const isCollected = collected.includes(i)
        const isDragging = drag?.stone === i
        return (
          <button
            key={i}
            type="button"
            className="ss-water-play-stone"
            data-stone={i}
            data-collected={isCollected ? 'true' : 'false'}
            data-dragging={isDragging ? 'true' : 'false'}
            style={{ left: stone.left, top: stone.top, '--stone-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 颗石子，拖到瓶子里`}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !done && !isCollected) {
                e.preventDefault()
                sfx.unlock()
                setCollected((prev) => (prev.includes(i) ? prev : [...prev, i]))
                const bottle = sceneRef.current?.querySelector('.ss-water-play-bottle')
                if (bottle) {
                  const rect = bottle.getBoundingClientRect()
                  setSplash({ id: Date.now(), x: rect.left + rect.width / 2, y: rect.top + rect.height * 0.08 })
                }
                driver.dispatch({ type: 'playStep' })
              }
            }}
          >
            <Stone />
          </button>
        )
      })}

      {drag && (
        <span
          className="ss-water-play-ghost"
          data-over={drag.over ? 'true' : 'false'}
          style={{ left: drag.x, top: drag.y }}
          aria-hidden
        >
          <Stone />
        </span>
      )}

      {splash && (
        <span className="ss-water-play-splash" style={{ left: splash.x, top: splash.y }} aria-hidden>
          <SparkleBurst playKey={splash.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-water-play-celebrate" aria-live="polite">
          <span className="ss-water-play-celebrate-text">水涨上来啦！</span>
          <span className="ss-water-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}