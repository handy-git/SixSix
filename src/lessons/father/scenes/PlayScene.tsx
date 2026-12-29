import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Father } from '../art/Father'
import { Heart } from '../art/Heart'

/** 三颗小爱心散在爸爸周围：都在计数器下方安全区，互不遮挡 */
const HEARTS = [
  { left: '29%', top: '60%' },
  { left: '50%', top: '75%' },
  { left: '71%', top: '60%' },
] as const

interface SparkFx {
  id: number
  index: number
}

/**
 * 玩：把小爱心送给爸爸。
 * 依次点亮三颗小爱心，每送一颗，爸爸就把怀里的小宝贝往上举一截；三颗都收到后，爸爸把宝贝举过头顶一起欢呼。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [spark, setSpark] = useState<SparkFx | null>(null)
  const sparkTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)
  const hearts = HEARTS.slice(0, goal)

  useEffect(
    () => () => {
      if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    },
    [],
  )

  const stepOn = (index: number): void => {
    if (done || index !== stepsDone) return
    sfx.unlock()
    setSpark({ id: Date.now() + index, index })
    if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    sparkTimer.current = window.setTimeout(() => setSpark(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-father-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-father-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-father-play-speaker"
          aria-label="再听一遍送爱心提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-father-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-father-play-counter-icon">
          <Father detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-father-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <span
        className="ss-father-play-dad"
        data-lift={stepsDone}
        aria-hidden
      >
        <Father />
      </span>

      {hearts.map((pos, i) => {
        const lit = i < stepsDone
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-father-play-heart"
            data-lit={lit ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!lit && !next)}
            style={{ left: pos.left, top: pos.top } as CSSProperties}
            aria-label={lit ? `第 ${i + 1} 颗小爱心，已经送给爸爸` : `第 ${i + 1} 颗小爱心，点一下送给爸爸`}
            onClick={() => stepOn(i)}
          >
            <Heart />
          </button>
        )
      })}

      {!done && stepsDone === 0 && hearts[0] && (
        <span
          className="ss-father-play-hint"
          style={{ left: hearts[0]!.left, top: hearts[0]!.top } as CSSProperties}
          aria-hidden
        >
          <HandPointer size={54} />
        </span>
      )}

      {spark && hearts[spark.index] && (
        <span
          key={spark.id}
          className="ss-father-play-spark"
          style={{ left: hearts[spark.index]!.left, top: hearts[spark.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={spark.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-father-play-celebrate" aria-live="polite">
          <span className="ss-father-play-celebrate-text">举高高啦！</span>
          <span className="ss-father-play-confetti" aria-hidden>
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
