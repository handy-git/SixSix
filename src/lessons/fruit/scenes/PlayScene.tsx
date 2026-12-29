import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Basket } from '../art/Basket'
import { Fruit } from '../art/Fruit'

/** 三个果子散在果园空地上：左右各一个，中间偏下一个，都在计数器下方安全区 */
const PLAY_FRUITS = [
  { left: '28%', top: '50%', label: '果子' },
  { left: '72%', top: '50%', label: '果子' },
  { left: '50%', top: '66%', label: '果子' },
] as const

interface PickFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
}

/**
 * 玩：果园收果子。
 * 点一点散在地上的果子，它就跳进小篮子里；每收一个听一遍「果」，
 * 三个都收进篮子后撒花庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<PickFx | null>(null)
  const [flying, setFlying] = useState<PickFx | null>(null)
  const basketRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const fruits = PLAY_FRUITS.slice(0, goal)
  const nextIndex = fruits.findIndex((_, i) => !collected.includes(i))
  const done = steps >= goal

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pick = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || steps >= goal) return
    const fruitRect = event.currentTarget.getBoundingClientRect()
    const basketRect = basketRef.current?.getBoundingClientRect()
    const x = fruitRect.left + fruitRect.width / 2
    const y = fruitRect.top + fruitRect.height / 2
    const fx: PickFx = {
      id: Date.now() + index,
      x,
      y,
      dx: basketRect ? basketRect.left + basketRect.width / 2 - x : 0,
      dy: basketRect ? basketRect.top + basketRect.height * 0.4 - y : 0,
    }
    setBurst(fx)
    setFlying(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 760)
  }

  return (
    <div className="ss-fruit-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍收果子提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-fruit-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <Fruit detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-fruit-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <div className="ss-fruit-play-basket" ref={basketRef} data-done={done ? 'true' : 'false'}>
        {collected.map((i) => (
          <Fruit key={i} className="ss-fruit-play-basket-fruit" detailed={false} />
        ))}
        <Basket />
      </div>

      {fruits.map((fruit, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-fruit-play-fruit"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: fruit.left, top: fruit.top, '--fruit-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 个${fruit.label}，点一下收进篮子`}
            onClick={(e) => pick(i, e)}
          >
            {nextIndex === i && <span className="ss-fruit-play-fruit-ring" aria-hidden />}
            <Fruit />
          </button>
        )
      })}

      {burst && (
        <span className="ss-fruit-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {flying && (
        <span
          className="ss-fruit-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          <Fruit detailed={false} />
        </span>
      )}

      {done && (
        <span className="ss-fruit-play-celebrate" aria-live="polite">
          <span className="ss-fruit-play-celebrate-text">收满篮子啦！记住「果」</span>
          <span className="ss-fruit-play-confetti" aria-hidden>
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
