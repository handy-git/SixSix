import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Duckling } from '../art/Duckling'
import { HomeDoor } from '../art/HomeDoor'

/** 三只小鸭散在家周围：左右下各一只，留出中间的小门 */
const DUCKS = [
  { left: '26%', top: '60%', Art: Duckling, label: '小黄鸭' },
  { left: '74%', top: '60%', Art: Duckling, label: '小黄鸭' },
  { left: '50%', top: '80%', Art: Duckling, label: '小黄鸭' },
] as const

interface PickFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
}

/**
 * 玩：小鸭回家。
 * 点一点散在外面的小黄鸭，它就摇摇摆摆走回中间圆圆的小门里；
 * 三只都回家后门内凑齐小鸭，撒花庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<PickFx | null>(null)
  const [flying, setFlying] = useState<PickFx | null>(null)
  const doorRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const ducks = DUCKS.slice(0, goal)
  const nextIndex = ducks.findIndex((_, i) => !collected.includes(i))
  const done = steps >= goal

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pick = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || steps >= goal) return
    const duckRect = event.currentTarget.getBoundingClientRect()
    const doorRect = doorRef.current?.getBoundingClientRect()
    const x = duckRect.left + duckRect.width / 2
    const y = duckRect.top + duckRect.height / 2
    const fx: PickFx = {
      id: Date.now() + index,
      x,
      y,
      dx: doorRect ? doorRect.left + doorRect.width / 2 - x : 0,
      dy: doorRect ? doorRect.top + doorRect.height * 0.45 - y : 0,
    }
    setBurst(fx)
    setFlying(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 760)
  }

  return (
    <div className="ss-return-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍送小鸭回家的提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-return-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <HomeDoor detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-return-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <div className="ss-return-play-door" ref={doorRef} data-done={done ? 'true' : 'false'}>
        <HomeDoor />
        {collected.map((i) => (
          <Duckling key={i} className="ss-return-play-door-duck" detailed={false} />
        ))}
      </div>

      {ducks.map((duck, i) => {
        const isCollected = collected.includes(i)
        const Duck = duck.Art
        return (
          <button
            key={i}
            type="button"
            className="ss-return-play-duck"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: duck.left, top: duck.top, '--duck-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 只${duck.label}，点一下送它回家`}
            onClick={(e) => pick(i, e)}
          >
            {nextIndex === i && <span className="ss-return-play-duck-ring" aria-hidden />}
            <Duck />
          </button>
        )
      })}

      {burst && (
        <span className="ss-return-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {flying && (
        <span
          className="ss-return-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          <Duckling detailed={false} />
        </span>
      )}

      {done && (
        <span className="ss-return-play-celebrate" aria-live="polite">
          <span className="ss-return-play-celebrate-text">小鸭都回家啦！记住「回」</span>
          <span className="ss-return-play-confetti" aria-hidden>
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
