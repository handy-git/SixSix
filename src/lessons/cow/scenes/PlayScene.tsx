import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Cow } from '../art/Cow'
import { CowGrass } from '../art/CowGrass'

/** 三丛青草在草地上的位置：左、中、右散开，不挡小牛的脸 */
const GRASSES = [
  { left: '22%', top: '68%' },
  { left: '38%', top: '82%' },
  { left: '58%', top: '72%' },
] as const

interface DragInfo {
  grass: number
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
 * 玩：牧场喂小牛。
 * 把草地上的青草拖到小牛嘴边（轻点一下也会喂过去），每喂一丛，小牛低头嚼一嚼，三丛吃完就饱啦。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [drag, setDrag] = useState<DragInfo | null>(null)
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const [chewId, setChewId] = useState<number | null>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ grass: number; startX: number; startY: number; moved: boolean } | null>(null)
  const lastTouchAt = useRef(0)
  const chewTimer = useRef<number | null>(null)

  const grasses = GRASSES.slice(0, goal)

  const feedGrass = (index: number): void => {
    const el = sceneRef.current
    if (!el || done || collected.includes(index)) return
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    const mouth = el.querySelector('.ss-cow-play-mouth')
    if (mouth) {
      const rect = mouth.getBoundingClientRect()
      setBurst({ id: Date.now(), x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
    }
    setChewId(index)
    if (chewTimer.current) window.clearTimeout(chewTimer.current)
    chewTimer.current = window.setTimeout(() => setChewId(null), 900)
    driver.dispatch({ type: 'playStep' })
  }

  useEffect(
    () => () => {
      if (chewTimer.current) window.clearTimeout(chewTimer.current)
    },
    [],
  )

  useEffect(() => {
    const el = sceneRef.current
    if (!el) return

    const overMouth = (x: number, y: number): boolean => {
      const mouth = el.querySelector('.ss-cow-play-mouth')
      if (!mouth) return false
      const rect = mouth.getBoundingClientRect()
      const pad = Math.max(30, rect.width * 0.28)
      return x >= rect.left - pad && x <= rect.right + pad && y >= rect.top - pad && y <= rect.bottom + pad
    }
    const grassFrom = (target: EventTarget | null): number | null => {
      const box = (target as Element | null)?.closest?.('[data-grass]') as HTMLElement | null
      const idx = box ? Number(box.getAttribute('data-grass')) : NaN
      return Number.isInteger(idx) ? idx : null
    }
    const feed = (grass: number): void => feedGrass(grass)
    const begin = (grass: number, x: number, y: number): void => {
      if (done || collected.includes(grass)) return
      sfx.unlock()
      dragRef.current = { grass, startX: x, startY: y, moved: false }
      setDrag({ grass, x, y, over: overMouth(x, y) })
    }
    const move = (x: number, y: number): void => {
      const info = dragRef.current
      if (!info) return
      if (!info.moved && Math.hypot(x - info.startX, y - info.startY) >= 8) info.moved = true
      setDrag({ grass: info.grass, x, y, over: overMouth(x, y) })
    }
    const finish = (x: number, y: number, cancelled: boolean): void => {
      const info = dragRef.current
      if (!info) return
      dragRef.current = null
      setDrag(null)
      if (cancelled) return
      if (info.moved ? overMouth(x, y) : true) feed(info.grass)
    }

    const onTouchStart = (event: TouchEvent): void => {
      lastTouchAt.current = Date.now()
      if (event.touches.length !== 1) return
      const grass = grassFrom(event.target)
      if (grass === null) return
      if (event.cancelable) event.preventDefault()
      const touch = event.touches[0]!
      begin(grass, touch.clientX, touch.clientY)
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
      const grass = grassFrom(event.target)
      if (grass === null) return
      event.preventDefault()
      begin(grass, event.clientX, event.clientY)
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
    <div className="ss-cow-play" data-complete={done ? 'true' : 'false'} ref={sceneRef}>
      <div className="ss-wood-banner ss-play-banner ss-cow-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-cow-play-speaker"
          aria-label="再听一遍喂小牛提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-cow-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-cow-play-counter-icon">
          <Cow detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-cow-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <div className="ss-cow-play-cow" data-chewing={chewId != null ? 'true' : 'false'}>
        <Cow />
        <span className="ss-cow-play-mouth" aria-hidden />
      </div>

      {grasses.map((grass, i) => {
        const isCollected = collected.includes(i)
        const isDragging = drag?.grass === i
        return (
          <button
            key={i}
            type="button"
            className="ss-cow-play-grass"
            data-grass={i}
            data-collected={isCollected ? 'true' : 'false'}
            data-dragging={isDragging ? 'true' : 'false'}
            style={{ left: grass.left, top: grass.top, '--grass-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 丛青草，拖到小牛嘴边喂它`}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !done && !isCollected) {
                e.preventDefault()
                feedGrass(i)
              }
            }}
          >
            <CowGrass />
          </button>
        )
      })}

      {drag && (
        <span
          className="ss-cow-play-ghost"
          data-over={drag.over ? 'true' : 'false'}
          style={{ left: drag.x, top: drag.y }}
          aria-hidden
        >
          <CowGrass />
        </span>
      )}

      {burst && (
        <span className="ss-cow-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-cow-play-celebrate" aria-live="polite">
          <span className="ss-cow-play-celebrate-text">吃饱啦！记住「牛」</span>
          <span className="ss-cow-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
