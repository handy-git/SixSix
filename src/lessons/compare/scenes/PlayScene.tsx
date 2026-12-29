import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type KeyboardEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Rabbit } from '../art/Rabbit'

/** 每一轮哪边更高：右、左、右，避免孩子只点同一侧 */
const TALL_SIDE = [1, 0, 1] as const

const RABBITS = [
  { left: '38%', top: '46%', variant: 'cream' as const },
  { left: '72%', top: '46%', variant: 'gray' as const },
]

interface BurstFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：比一比高矮。
 * 每轮两只小兔子站在身高尺旁，点出长得更高的那一只；点错只轻抖提示，不计数。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [picked, setPicked] = useState<number | null>(null)
  const [wrongSide, setWrongSide] = useState<number | null>(null)
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const timers = useRef<number[]>([])

  const round = Math.min(steps, goal)
  const tallSide = TALL_SIDE[round % TALL_SIDE.length]

  useEffect(
    () => () => {
      timers.current.forEach((t) => window.clearTimeout(t))
    },
    [],
  )

  const later = (fn: () => void, ms: number): void => {
    timers.current.push(window.setTimeout(fn, ms))
  }

  const choose = (side: number, event: MouseEvent<HTMLButtonElement> | KeyboardEvent<HTMLButtonElement>): void => {
    if (done) return
    const rect = event.currentTarget.getBoundingClientRect()
    if (side === tallSide) {
      sfx.unlock()
      setPicked(side)
      setWrongSide(null)
      setBurst({ id: Date.now() + side, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
      driver.dispatch({ type: 'playStep' })
      later(() => setPicked(null), 520)
      later(() => setBurst(null), 760)
    } else {
      sfx.unlock()
      sfx.play('wrong')
      setWrongSide(side)
      later(() => setWrongSide(null), 440)
    }
  }

  return (
    <div className="ss-compare-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍比高矮提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-compare-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <Rabbit detailed={false} variant="cream" />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-compare-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      {/* 中间身高尺，纯装饰 */}
      <div className="ss-compare-ruler" aria-hidden>
        <span className="ss-compare-ruler-post" />
      </div>

      {RABBITS.map((rabbit, side) => {
        const isTall = side === tallSide
        const isPicked = picked === side
        const isWrong = wrongSide === side
        return (
          <button
            key={side}
            type="button"
            className="ss-compare-play-rabbit"
            data-tall={isTall ? 'true' : 'false'}
            data-picked={isPicked ? 'true' : 'false'}
            data-wrong={isWrong ? 'true' : 'false'}
            style={{ left: rabbit.left, top: rabbit.top } as CSSProperties}
            aria-label={`第 ${side + 1} 只小兔子，${isTall ? '更高' : '更矮'}`}
            onClick={(e) => choose(side, e)}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !done) {
                e.preventDefault()
                choose(side, e)
              }
            }}
          >
            {isTall && !done && <span className="ss-compare-play-rabbit-ring" aria-hidden />}
            <Rabbit variant={rabbit.variant} />
          </button>
        )
      })}

      {burst && (
        <span className="ss-compare-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {done && (
        <span className="ss-compare-play-celebrate" aria-live="polite">
          <span className="ss-compare-play-celebrate-text">都比完啦！记住「比」</span>
          <span className="ss-compare-play-confetti" aria-hidden>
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
