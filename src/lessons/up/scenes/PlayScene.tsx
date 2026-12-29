import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { FuelStar } from '../art/FuelStar'
import { Rocket } from '../art/Rocket'

/** 小火箭的升空轨迹：从发射坪一步步升到天上 */
const ROCKET_TRAIL = [
  { left: '50%', top: '86%' },
  { left: '50%', top: '70%' },
  { left: '50%', top: '54%' },
  { left: '50%', top: '36%' },
] as const

/** 空中三颗燃料小星星，左右交替排布，依次点亮 */
const FUEL_STARS = [
  { left: '30%', top: '62%' },
  { left: '72%', top: '48%' },
  { left: '32%', top: '32%' },
] as const

interface SparkFx {
  id: number
  index: number
}

/**
 * 玩：小火箭飞上天。
 * 依次点亮空中的三颗小星星给火箭加燃料，每点亮一颗火箭往上飞一段；三颗加满后火箭带着火焰飞上天空。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [spark, setSpark] = useState<SparkFx | null>(null)
  const sparkTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)
  const stars = FUEL_STARS.slice(0, goal)
  const rocketPos = ROCKET_TRAIL[Math.min(stepsDone, ROCKET_TRAIL.length - 1)] ?? ROCKET_TRAIL[0]!

  useEffect(
    () => () => {
      if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    },
    [],
  )

  const lightStar = (index: number): void => {
    if (done || index !== stepsDone) return
    sfx.unlock()
    setSpark({ id: Date.now() + index, index })
    if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    sparkTimer.current = window.setTimeout(() => setSpark(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-up-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-up-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-up-play-speaker"
          aria-label="再听一遍小火箭上天提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-up-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-up-play-counter-icon">
          <Rocket detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-up-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <span
        className="ss-up-play-rocket-wrap"
        style={{ left: rocketPos.left, top: rocketPos.top }}
        aria-hidden
      >
        <Rocket flame={done || stepsDone > 0} className="ss-up-play-rocket" />
      </span>

      {stars.map((pos, i) => {
        const lit = i < stepsDone
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-up-play-star"
            data-lit={lit ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!lit && !next)}
            style={{ left: pos.left, top: pos.top } as CSSProperties}
            aria-label={lit ? `第 ${i + 1} 颗燃料星，已经点亮` : `第 ${i + 1} 颗燃料星，点一下加燃料`}
            onClick={() => lightStar(i)}
          >
            <FuelStar />
          </button>
        )
      })}

      {!done && stepsDone === 0 && stars[0] && (
        <span
          className="ss-up-play-hint"
          style={{ left: stars[0].left, top: stars[0].top } as CSSProperties}
          aria-hidden
        >
          <HandPointer size={54} />
        </span>
      )}

      {spark && stars[spark.index] && (
        <span
          key={spark.id}
          className="ss-up-play-spark"
          style={{ left: rocketPos.left, top: rocketPos.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={spark.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-up-play-celebrate" aria-live="polite">
          <span className="ss-up-play-celebrate-text">飞上天啦！</span>
          <span className="ss-up-play-confetti" aria-hidden>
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
