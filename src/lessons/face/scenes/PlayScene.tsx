import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { BreadLoaf } from '../art/BreadLoaf'
import { DoughBall } from '../art/DoughBall'

/** 三团小面团散在烤盘周围：左右下各一件，留出桌沿 */
const DOUGHS = [
  { left: '27%', top: '58%', label: '小面团' },
  { left: '79%', top: '60%', label: '小面团' },
  { left: '50%', top: '80%', label: '小面团' },
] as const

interface PickFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
}

/**
 * 玩：面包出炉啦。
 * 点一点散在外面的小面团，它就飞到烤盘上烤成金黄的小面包；每烤好一个听一遍「面」，
 * 三个都摆上烤盘后撒花庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<PickFx | null>(null)
  const [flying, setFlying] = useState<PickFx | null>(null)
  const trayRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const doughs = DOUGHS.slice(0, goal)
  const nextIndex = doughs.findIndex((_, i) => !collected.includes(i))
  const done = steps >= goal

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pick = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || steps >= goal) return
    const doughRect = event.currentTarget.getBoundingClientRect()
    const trayRect = trayRef.current?.getBoundingClientRect()
    const x = doughRect.left + doughRect.width / 2
    const y = doughRect.top + doughRect.height / 2
    const fx: PickFx = {
      id: Date.now() + index,
      x,
      y,
      dx: trayRect ? trayRect.left + trayRect.width / 2 - x : 0,
      dy: trayRect ? trayRect.top + trayRect.height * 0.4 - y : 0,
    }
    setBurst(fx)
    setFlying(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 760)
  }

  return (
    <div className="ss-face-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍摆面团上烤盘的提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-face-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <BreadLoaf detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-face-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <div className="ss-face-play-tray" ref={trayRef} data-done={done ? 'true' : 'false'}>
        {collected.map((i) => (
          <BreadLoaf key={i} className="ss-face-play-tray-loaf" detailed={false} />
        ))}
      </div>

      {doughs.map((dough, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-face-play-dough"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: dough.left, top: dough.top, '--dough-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 个${dough.label}，点一下摆上烤盘`}
            onClick={(e) => pick(i, e)}
          >
            {nextIndex === i && <span className="ss-face-play-dough-ring" aria-hidden />}
            <DoughBall />
          </button>
        )
      })}

      {burst && (
        <span className="ss-face-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {flying && (
        <span
          className="ss-face-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          <DoughBall detailed={false} />
        </span>
      )}

      {done && (
        <span className="ss-face-play-celebrate" aria-live="polite">
          <span className="ss-face-play-celebrate-text">面包出炉啦！记住「面」</span>
          <span className="ss-face-play-confetti" aria-hidden>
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
