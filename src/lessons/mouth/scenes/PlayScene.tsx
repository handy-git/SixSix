import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Berry } from '../art/Berry'
import { Hippo } from '../art/Hippo'

/** 三颗果子散在草地上：左半区，不挡小河马的嘴 */
const BERRIES = [
  { left: '24%', top: '68%' },
  { left: '38%', top: '82%' },
  { left: '52%', top: '70%' },
] as const

interface DragInfo {
  berry: number
  x: number
  y: number
  over: boolean
}

interface BurstFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：喂小河马吃果子。
 * 把草地上的小红果子点一点（或拖进河马张开的大嘴），每喂一颗它就嚼一口，喂满三颗就笑哈哈。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [drag, setDrag] = useState<DragInfo | null>(null)
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ berry: number; startX: number; startY: number; moved: boolean } | null>(null)
  const lastTouchAt = useRef(0)

  useEffect(() => {
    const el = sceneRef.current
    if (!el) return

    const mouthCenter = (): { x: number; y: number } | null => {
      const hippo = el.querySelector('.ss-mouth-play-hippo')
      if (!hippo) return null
      const rect = hippo.getBoundingClientRect()
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height * 0.72 }
    }
    const overMouth = (x: number, y: number): boolean => {
      const hippo = el.querySelector('.ss-mouth-play-hippo')
      if (!hippo) return false
      const rect = hippo.getBoundingClientRect()
      const pad = Math.max(34, rect.width * 0.26)
      return x >= rect.left - pad && x <= rect.right + pad && y >= rect.top - pad && y <= rect.bottom + pad
    }
    const berryFrom = (target: EventTarget | null): number | null => {
      const box = (target as Element | null)?.closest?.('[data-berry]') as HTMLElement | null
      const idx = box ? Number(box.getAttribute('data-berry')) : NaN
      return Number.isInteger(idx) ? idx : null
    }
    const feed = (berry: number): void => {
      if (done || collected.includes(berry)) return
      setCollected((prev) => (prev.includes(berry) ? prev : [...prev, berry]))
      const center = mouthCenter()
      if (center) setBurst({ id: Date.now(), x: center.x, y: center.y })
      driver.dispatch({ type: 'playStep' })
    }
    const begin = (berry: number, x: number, y: number): void => {
      if (done || collected.includes(berry)) return
      sfx.unlock()
      dragRef.current = { berry, startX: x, startY: y, moved: false }
      setDrag({ berry, x, y, over: overMouth(x, y) })
    }
    const move = (x: number, y: number): void => {
      const info = dragRef.current
      if (!info) return
      if (!info.moved && Math.hypot(x - info.startX, y - info.startY) >= 8) info.moved = true
      setDrag({ berry: info.berry, x, y, over: overMouth(x, y) })
    }
    const finish = (x: number, y: number, cancelled: boolean): void => {
      const info = dragRef.current
      if (!info) return
      dragRef.current = null
      setDrag(null)
      if (cancelled) return
      // 拖到嘴上，或者原地轻点果子，都能喂给河马；拖到别处松手就放回草地
      if (info.moved ? overMouth(x, y) : true) feed(info.berry)
    }

    const onTouchStart = (event: TouchEvent): void => {
      lastTouchAt.current = Date.now()
      if (event.touches.length !== 1) return
      const berry = berryFrom(event.target)
      if (berry === null) return
      if (event.cancelable) event.preventDefault()
      const touch = event.touches[0]!
      begin(berry, touch.clientX, touch.clientY)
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
      const berry = berryFrom(event.target)
      if (berry === null) return
      event.preventDefault()
      begin(berry, event.clientX, event.clientY)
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
    <div className="ss-mouth-play" data-complete={done ? 'true' : 'false'} ref={sceneRef}>
      <div className="ss-wood-banner ss-play-banner ss-mouth-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-mouth-play-speaker"
          aria-label="再听一遍喂果子提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-mouth-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-mouth-play-counter-icon">
          <Berry />
        </span>
        <strong key={steps} className="ss-mouth-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <div className="ss-mouth-play-hippo-wrap">
        <Hippo pose={done ? 'happy' : 'waiting'} className="ss-mouth-play-hippo" />
      </div>

      {!done && steps === 0 && !drag && (
        <span className="ss-mouth-play-hint" aria-hidden>
          <HandPointer size={54} />
        </span>
      )}

      {BERRIES.map((berry, i) => {
        const isCollected = collected.includes(i)
        const isDragging = drag?.berry === i
        return (
          <button
            key={i}
            type="button"
            className="ss-mouth-play-berry"
            data-berry={i}
            data-collected={isCollected ? 'true' : 'false'}
            data-dragging={isDragging ? 'true' : 'false'}
            style={{ left: berry.left, top: berry.top, '--berry-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 颗果子，喂给小河马`}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !done && !isCollected) {
                e.preventDefault()
                sfx.unlock()
                setCollected((prev) => (prev.includes(i) ? prev : [...prev, i]))
                const hippo = sceneRef.current?.querySelector('.ss-mouth-play-hippo')
                if (hippo) {
                  const rect = hippo.getBoundingClientRect()
                  setBurst({ id: Date.now(), x: rect.left + rect.width / 2, y: rect.top + rect.height * 0.72 })
                }
                driver.dispatch({ type: 'playStep' })
              }
            }}
          >
            <Berry />
          </button>
        )
      })}

      {drag && (
        <span
          className="ss-mouth-play-ghost"
          data-over={drag.over ? 'true' : 'false'}
          style={{ left: drag.x, top: drag.y }}
          aria-hidden
        >
          <Berry />
        </span>
      )}

      {burst && (
        <span className="ss-mouth-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-mouth-play-celebrate" aria-live="polite">
          <span className="ss-mouth-play-celebrate-text">吃饱啦！</span>
          <span className="ss-mouth-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
