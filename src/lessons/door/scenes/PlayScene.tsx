import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Door } from '../art/Door'
import { PlayDoor } from '../art/PlayDoor'

/**
 * 玩：敲敲门找朋友。
 * 敲三下小木门，门板一下下往里打开，门后的小白兔朋友慢慢露出来；敲满三下大门敞开，朋友开心跳出来。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [rattle, setRattle] = useState(false)
  const [spark, setSpark] = useState<{ id: number } | null>(null)
  const sparkTimer = useRef<number | null>(null)

  const open = Math.min(steps, goal) / Math.max(1, goal)

  useEffect(
    () => () => {
      if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    },
    [],
  )

  const knock = (): void => {
    if (done) return
    sfx.unlock()
    setRattle(true)
    setSpark({ id: Date.now() })
    if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    sparkTimer.current = window.setTimeout(() => setSpark(null), 620)
    window.setTimeout(() => setRattle(false), 320)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-door-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-door-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-door-play-speaker"
          aria-label="再听一遍敲门找朋友提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-door-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-door-play-counter-icon">
          <Door detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-door-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <PlayDoor open={open} done={done} rattle={rattle} onKnock={knock} />

      {spark && (
        <span className="ss-door-play-spark" aria-hidden>
          <SparkleBurst playKey={spark.id} count={12} tone="white" />
        </span>
      )}

      {!done && steps === 0 && (
        <span className="ss-door-play-hint" aria-hidden>
          <HandPointer size={54} />
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-door-play-fox" />

      {done && (
        <span className="ss-door-play-celebrate" aria-live="polite">
          <span className="ss-door-play-celebrate-text">门打开啦！</span>
          <span className="ss-door-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
