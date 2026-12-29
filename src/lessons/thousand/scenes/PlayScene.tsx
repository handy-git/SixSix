import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { SwingFrame } from '../art/SwingFrame'
import { SwingSeat } from '../art/SwingSeat'

/** 推一下秋千就抬高一级摆动幅度：0 几乎静止，1 轻轻晃，2 荡得高 */
const SWING_STAGES = 3 as const

interface SparkFx {
  id: number
}

/**
 * 玩：小狐狸荡秋千。
 * 点一点秋千把它推一推，秋千一下比一下荡得高；推满三次，狐狸开心欢呼。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [spark, setSpark] = useState<SparkFx | null>(null)
  const sparkTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)
  const swingStage = Math.min(stepsDone, SWING_STAGES - 1)

  useEffect(
    () => () => {
      if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    },
    [],
  )

  const push = (): void => {
    if (done) return
    sfx.unlock()
    sfx.play('pop')
    setSpark({ id: Date.now() })
    if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    sparkTimer.current = window.setTimeout(() => setSpark(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-thousand-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-thousand-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-thousand-play-speaker"
          aria-label="再听一遍小秋千提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-thousand-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-thousand-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <div className="ss-thousand-play-swing">
        <SwingFrame className="ss-thousand-play-frame" />

        <Fox pose={done ? 'happy' : 'look'} className="ss-thousand-play-fox" />

        <button
          type="button"
          className="ss-thousand-play-hanger"
          data-stage={swingStage}
          data-done={done ? 'true' : 'false'}
          aria-label={done ? '秋千荡得高高的' : '点一点秋千，把它推一推'}
          onClick={push}
        >
          <SwingSeat />
        </button>

        {!done && stepsDone === 0 && (
          <span className="ss-thousand-play-hint" aria-hidden>
            <HandPointer size={54} />
          </span>
        )}

        {spark && (
          <span className="ss-thousand-play-spark" aria-hidden>
            <SparkleBurst playKey={spark.id} count={12} tone="white" />
          </span>
        )}
      </div>

      {done && (
        <span className="ss-thousand-play-celebrate" aria-live="polite">
          <span className="ss-thousand-play-celebrate-text">秋千荡得高高的！</span>
          <span className="ss-thousand-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
