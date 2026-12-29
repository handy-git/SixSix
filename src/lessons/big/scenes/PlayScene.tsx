import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Balloon } from '../art/Balloon'
import { Elephant } from '../art/Elephant'

interface BurstFx {
  id: number
}

/**
 * 玩：大象吹气球。
 * 连点气球帮大象吹气，气球一下比一下大；吹满三次，气球变得大大的，大象开心欢呼。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const burstTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)
  const balloonStage = Math.min(stepsDone, goal - 1)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const blow = (): void => {
    if (done) return
    sfx.unlock()
    sfx.play('pop')
    setBurst({ id: Date.now() })
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    burstTimer.current = window.setTimeout(() => setBurst(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-big-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-big-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-big-play-speaker"
          aria-label="再听一遍吹气球提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-big-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-big-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <Elephant pose={done ? 'happy' : 'look'} className="ss-big-play-elephant" />

      <button
        type="button"
        className="ss-big-play-balloon"
        data-stage={balloonStage}
        data-done={done ? 'true' : 'false'}
        aria-label={done ? '气球吹得大大的' : '点一点气球，帮大象吹气'}
        onClick={blow}
      >
        <Balloon stage={balloonStage} />
      </button>

      {!done && stepsDone === 0 && (
        <span className="ss-big-play-hint" aria-hidden>
          <HandPointer size={54} />
        </span>
      )}

      {burst && (
        <span className="ss-big-play-burst" aria-hidden>
          <SparkleBurst playKey={burst.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-big-play-celebrate" aria-live="polite">
          <span className="ss-big-play-celebrate-text">气球吹得大大的！</span>
          <span className="ss-big-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
