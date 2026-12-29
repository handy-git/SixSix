import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Apple } from '../art/Apple'

/** 三只苹果在树冠上的位置：第一只（右侧最大、带光环）优先高亮 */
const PLAY_APPLES = [
  { left: '70%', top: '31%', big: true },
  { left: '31.5%', top: '34.5%', big: false },
  { left: '46.5%', top: '42.5%', big: false },
] as const

interface PickFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
}

export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<PickFx | null>(null)
  const [flying, setFlying] = useState<PickFx | null>(null)
  const counterRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const apples = PLAY_APPLES.slice(0, goal)
  const nextIndex = apples.findIndex((_, i) => !collected.includes(i))
  const done = steps >= goal

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pick = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || steps >= goal) return
    const appleRect = event.currentTarget.getBoundingClientRect()
    const counterRect = counterRef.current?.getBoundingClientRect()
    const x = appleRect.left + appleRect.width / 2
    const y = appleRect.top + appleRect.height / 2
    const fx: PickFx = {
      id: Date.now() + index,
      x,
      y,
      dx: counterRect ? counterRect.left + counterRect.width / 2 - x : 0,
      dy: counterRect ? counterRect.top + counterRect.height / 2 - y : 0,
    }
    setBurst(fx)
    setFlying(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 760)
  }

  return (
    <div className="ss-apple-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍摘苹果提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>
      <div className="ss-play-counter ss-apple-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'} ref={counterRef}>
        <span className="ss-play-counter-icon">
          <Apple detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-apple-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      {apples.map((apple, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-apple-play-apple"
            data-big={apple.big ? 'true' : 'false'}
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: apple.left, top: apple.top, '--float-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 个苹果`}
            onClick={(e) => pick(i, e)}
          >
            {nextIndex === i && <span className="ss-apple-play-apple-ring" aria-hidden />}
            <Apple />
          </button>
        )
      })}

      {burst && (
        <span className="ss-apple-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {flying && (
        <span
          className="ss-apple-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          <Apple detailed={false} />
        </span>
      )}

      {done && (
        <span className="ss-apple-play-celebrate" aria-live="polite">
          <span className="ss-apple-play-celebrate-text">摘完啦！记住「苹」</span>
          <span className="ss-apple-play-confetti" aria-hidden>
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
