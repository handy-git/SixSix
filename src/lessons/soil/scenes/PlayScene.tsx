import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { SeedMound } from '../art/SeedMound'
import { SoilMound } from '../art/SoilMound'

/** 三垄小种子在泥土里排成一排，从左到右依次盖土 */
const MOUNDS = [
  { left: '30%', top: '60%' },
  { left: '50%', top: '70%' },
  { left: '70%', top: '60%' },
] as const

interface SparkFx {
  id: number
  index: number
}

/**
 * 玩（土字包）：给三粒小种子盖上泥土。
 * 依次点一下土堆把种子盖好，每盖一粒，土里就钻出一朵小花，引擎读一遍「土」。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [spark, setSpark] = useState<SparkFx | null>(null)
  const sparkTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)
  const mounds = MOUNDS.slice(0, goal)

  useEffect(
    () => () => {
      if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    },
    [],
  )

  const coverSeed = (index: number): void => {
    if (done || index !== stepsDone) return
    sfx.play('pop')
    setSpark({ id: Date.now() + index, index })
    if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    sparkTimer.current = window.setTimeout(() => setSpark(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-soil-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-soil-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-soil-play-speaker"
          aria-label="再听一遍盖种子提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-soil-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-soil-play-counter-icon">
          <SoilMound detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-soil-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {mounds.map((pos, i) => {
        const lit = i < stepsDone
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-soil-play-step"
            data-lit={lit ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!lit && !next)}
            style={{ left: pos.left, top: pos.top } as CSSProperties}
            aria-label={lit ? `第 ${i + 1} 粒种子，已经开花` : `第 ${i + 1} 粒种子，点一下盖上泥土`}
            onClick={() => coverSeed(i)}
          >
            {lit ? <SoilMound /> : <SeedMound />}
          </button>
        )
      })}

      {!done && stepsDone === 0 && mounds[0] && (
        <span
          className="ss-soil-play-hint"
          style={{ left: mounds[0].left, top: mounds[0].top } as CSSProperties}
          aria-hidden
        >
          <HandPointer size={54} />
        </span>
      )}

      {spark && mounds[spark.index] && (
        <span
          key={spark.id}
          className="ss-soil-play-spark"
          style={{ left: mounds[spark.index]!.left, top: mounds[spark.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={spark.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-soil-play-celebrate" aria-live="polite">
          <span className="ss-soil-play-celebrate-text">花开啦！</span>
          <span className="ss-soil-play-confetti" aria-hidden>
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
