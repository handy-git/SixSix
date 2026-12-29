import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Campfire } from '../art/Campfire'
import { Flame } from '../art/Flame'

interface SparkFx {
  id: number
  level: number
}

/**
 * 玩：暖暖的小火堆。
 * 点一点小火苗，火苗一跳一跳地长大，每点一下蹦出一串火星；三下定格成暖洋洋的小火堆，狐狸也凑过来取暖。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [spark, setSpark] = useState<SparkFx | null>(null)
  const sparkTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)
  const flameLevel = Math.min(2, stepsDone) as 0 | 1 | 2

  useEffect(
    () => () => {
      if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    },
    [],
  )

  const light = (): void => {
    if (done) return
    sfx.unlock()
    setSpark({ id: Date.now(), level: stepsDone })
    if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    sparkTimer.current = window.setTimeout(() => setSpark(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-fire-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-fire-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-fire-play-speaker"
          aria-label="再听一遍小火堆提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-fire-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-fire-play-counter-icon">
          <Flame detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-fire-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-fire-play-fox" />

      <button
        type="button"
        className="ss-fire-play-fire"
        aria-label={done ? '小火苗已经暖洋洋' : `点一点小火苗，第 ${stepsDone + 1} 次`}
        onClick={light}
      >
        <Campfire level={flameLevel} />
      </button>

      {!done && stepsDone === 0 && (
        <span className="ss-fire-play-hint" aria-hidden>
          <HandPointer size={54} />
        </span>
      )}

      {spark && (
        <span
          key={spark.id}
          className="ss-fire-play-spark"
          aria-hidden
          data-level={spark.level}
        >
          <SparkleBurst playKey={spark.id} count={12} tone="gold" />
        </span>
      )}

      {done && (
        <span className="ss-fire-play-celebrate" aria-live="polite">
          <span className="ss-fire-play-celebrate-text">小火苗暖洋洋！</span>
          <span className="ss-fire-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
