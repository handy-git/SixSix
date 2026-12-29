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

/** 野餐垫上的三个果子：从左到右按顺序点数 */
const FRUITS = [
  { left: '33%', top: '70%' },
  { left: '43%', top: '71%' },
  { left: '53%', top: '70%' },
] as const

interface PickFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：数果子。
 * 按顺序点垫子上的果子，点一个数一个，果子上跳出数字牌；旁边篮子里跟着添上一个果子，
 * 数满三个就撒花庆祝。每点一次引擎自动朗读目标字「个」。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<PickFx | null>(null)
  const fxTimer = useRef<number | null>(null)

  const fruits = FRUITS.slice(0, goal)
  const nextIndex = fruits.findIndex((_, i) => !collected.includes(i))
  const count = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pick = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || done) return
    const rect = event.currentTarget.getBoundingClientRect()
    setBurst({ id: Date.now() + index, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setBurst(null), 620)
  }

  return (
    <div className="ss-ge-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍数果子提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-ge-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <Fruit detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-ge-play-counter-num">
          {count}/{goal}
        </strong>
      </div>

      {fruits.map((fruit, i) => {
        const isCollected = collected.includes(i)
        const isNext = nextIndex === i
        return (
          <button
            key={i}
            type="button"
            className="ss-ge-play-fruit"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={isNext ? 'true' : 'false'}
            style={{ left: fruit.left, top: fruit.top, '--fruit-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={isCollected ? `第 ${i + 1} 个果子，已经数过` : `第 ${i + 1} 个果子，点一下数一数`}
            onClick={(e) => pick(i, e)}
          >
            {isNext && <span className="ss-ge-play-fruit-ring" aria-hidden />}
            <Fruit />
            {isCollected && (
              <span className="ss-ge-play-badge" aria-hidden>
                {i + 1}
              </span>
            )}
          </button>
        )
      })}

      <span className="ss-ge-play-basket" aria-hidden>
        <Basket count={count} />
      </span>

      {burst && (
        <span className="ss-ge-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {done && (
        <span className="ss-ge-play-celebrate" aria-live="polite">
          <span className="ss-ge-play-celebrate-text">数到三个啦！记住「个」</span>
          <span className="ss-ge-play-confetti" aria-hidden>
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
