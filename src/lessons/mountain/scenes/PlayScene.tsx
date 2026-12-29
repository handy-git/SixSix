import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Flag } from '../art/Flag'
import { Footprint } from '../art/Footprint'
import { MountainPeak } from '../art/MountainPeak'

/** 三层小脚印沿着小路从山脚排到山顶 */
const FOOTSTEPS = [
  { left: '25%', top: '76%' },
  { left: '45%', top: '61%' },
  { left: '65%', top: '46%' },
] as const

/** 小狐狸每点亮一个脚印就往上走一步，最后站在山顶 */
const FOX_TRAIL = [
  { left: '10%', top: '88%' },
  { left: '25%', top: '76%' },
  { left: '45%', top: '61%' },
  { left: '65%', top: '46%' },
] as const

interface SparkFx {
  id: number
  index: number
}

/**
 * 玩：小狐狸爬山。
 * 依次点亮三层小脚印，每点亮一个，小狐狸往上走一步，引擎读一遍「山」，最后在山顶插上小旗。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [spark, setSpark] = useState<SparkFx | null>(null)
  const sparkTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)
  const footprints = FOOTSTEPS.slice(0, goal)
  const foxPos = FOX_TRAIL[Math.min(stepsDone, FOX_TRAIL.length - 1)] ?? FOX_TRAIL[0]!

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
    <div className="ss-mountain-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-mountain-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-mountain-play-speaker"
          aria-label="再听一遍小狐狸爬山提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-mountain-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-mountain-play-counter-icon">
          <MountainPeak detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-mountain-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <span
        className="ss-mountain-play-fox-wrap"
        style={{ left: foxPos.left, top: foxPos.top }}
        aria-hidden
      >
        <Fox pose={done ? 'happy' : 'look'} className="ss-mountain-play-fox" />
      </span>

      {done && (
        <span className="ss-mountain-play-flag" aria-hidden>
          <Flag />
        </span>
      )}

      {footprints.map((pos, i) => {
        const lit = i < stepsDone
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-mountain-play-step"
            data-lit={lit ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!lit && !next)}
            style={{ left: pos.left, top: pos.top } as CSSProperties}
            aria-label={lit ? `第 ${i + 1} 个小脚印，已经点亮` : `第 ${i + 1} 个小脚印，点一下往上爬`}
            onClick={() => stepOn(i)}
          >
            <Footprint />
          </button>
        )
      })}

      {!done && stepsDone === 0 && footprints[0] && (
        <span
          className="ss-mountain-play-hint"
          style={{ left: footprints[0].left, top: footprints[0].top } as CSSProperties}
          aria-hidden
        >
          <HandPointer size={54} />
        </span>
      )}

      {spark && footprints[spark.index] && (
        <span
          key={spark.id}
          className="ss-mountain-play-spark"
          style={{ left: footprints[spark.index]!.left, top: footprints[spark.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={spark.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-mountain-play-celebrate" aria-live="polite">
          <span className="ss-mountain-play-celebrate-text">爬到山顶啦！</span>
          <span className="ss-mountain-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
