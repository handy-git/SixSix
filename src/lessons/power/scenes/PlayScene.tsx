import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Radish } from '../art/Radish'

interface PullFx {
  id: number
}

/**
 * 玩：小狐狸用力拔大萝卜。
 * 点一下萝卜使劲拔一次，萝卜从松土堆里一点点冒出来，拔满三次萝卜弹出，小狐狸欢呼。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [spark, setSpark] = useState<PullFx | null>(null)
  const sparkTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    },
    [],
  )

  const pull = (): void => {
    if (done) return
    sfx.unlock()
    setSpark({ id: Date.now() })
    if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    sparkTimer.current = window.setTimeout(() => setSpark(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-power-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-power-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-power-play-speaker"
          aria-label="再听一遍拔萝卜提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-power-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-power-play-counter-icon">
          <Radish detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-power-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />

      {/* 松土堆：盖住萝卜下半截，萝卜一点点拔出来 */}
      <span className="ss-power-play-soil" aria-hidden />

      <button
        type="button"
        className="ss-power-play-radish"
        data-step={stepsDone}
        data-done={done ? 'true' : 'false'}
        disabled={done}
        aria-label="点一点大萝卜，使劲拔出来"
        onClick={pull}
      >
        <Radish />
      </button>

      {!done && stepsDone === 0 && (
        <span className="ss-power-play-hint" aria-hidden>
          <HandPointer size={54} />
        </span>
      )}

      {spark && (
        <span className="ss-power-play-spark" aria-hidden>
          <SparkleBurst playKey={spark.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-power-play-celebrate" aria-live="polite">
          <span className="ss-power-play-celebrate-text">拔出来啦！</span>
          <span className="ss-power-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
