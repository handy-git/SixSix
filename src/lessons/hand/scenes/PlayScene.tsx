import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Handprint } from '../art/Handprint'

/** 三个小手印排在画板上，从左到右依次盖印 */
const STAMPS = [
  { left: '38%', top: '44%' },
  { left: '50%', top: '40%' },
  { left: '62%', top: '44%' },
] as const

interface SparkFx {
  id: number
  index: number
}

/**
 * 玩：小手印画。
 * 依次点按画板上的小手印章，盖出一个彩色小手印；每盖一个，引擎读一遍「手」，盖满三个就撒花庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [spark, setSpark] = useState<SparkFx | null>(null)
  const sparkTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)
  const stamps = STAMPS.slice(0, goal)

  useEffect(
    () => () => {
      if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    },
    [],
  )

  const stamp = (index: number): void => {
    if (done || index !== stepsDone) return
    sfx.play('pop')
    setSpark({ id: Date.now() + index, index })
    if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    sparkTimer.current = window.setTimeout(() => setSpark(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-hand-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-hand-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-hand-play-speaker"
          aria-label="再听一遍盖小手印提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-hand-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-hand-play-counter-icon">
          <Handprint detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-hand-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <Fox pose={done ? 'happy' : 'wave'} className="ss-lesson-fox ss-hand-play-fox" />

      {stamps.map((pos, i) => {
        const lit = i < stepsDone
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-hand-play-stamp"
            data-lit={lit ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!lit && !next)}
            style={{ left: pos.left, top: pos.top } as CSSProperties}
            aria-label={lit ? `第 ${i + 1} 个小手印，已经盖好` : `第 ${i + 1} 个小手印，点一下盖印`}
            onClick={() => stamp(i)}
          >
            <Handprint />
          </button>
        )
      })}

      {!done && stepsDone === 0 && stamps[0] && (
        <span
          className="ss-hand-play-hint"
          style={{ left: stamps[0]!.left, top: stamps[0]!.top } as CSSProperties}
          aria-hidden
        >
          <HandPointer size={54} />
        </span>
      )}

      {spark && stamps[spark.index] && (
        <span
          key={spark.id}
          className="ss-hand-play-spark"
          style={{ left: stamps[spark.index]!.left, top: stamps[spark.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={spark.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-hand-play-celebrate" aria-live="polite">
          <span className="ss-hand-play-celebrate-text">小手印盖好啦！</span>
          <span className="ss-hand-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
