import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Blocks } from '../art/Blocks'
import { BloomingFlower } from '../art/BloomingFlower'
import { MealBowl } from '../art/MealBowl'

/** 三件小事：积木搭好了、花儿开了、饭做好了；位置错开，都在计数器下方安全区 */
const TASKS = [
  { left: '30%', top: '58%', Art: Blocks, label: '积木搭好了' },
  { left: '52%', top: '54%', Art: BloomingFlower, label: '花儿开了' },
  { left: '73%', top: '58%', Art: MealBowl, label: '饭做好了' },
] as const

interface SparkFx {
  id: number
  index: number
}

/**
 * 玩：小事做完了。
 * 点一点虚线小图标，对应的小事就做完啦：积木搭好、花儿开了、饭做好了，一件件弹出并打上对勾；三件都做完一起撒花庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [finished, setFinished] = useState<number[]>([])
  const [spark, setSpark] = useState<SparkFx | null>(null)
  const sparkTimer = useRef<number | null>(null)

  const tasks = TASKS.slice(0, goal)
  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    },
    [],
  )

  const finish = (index: number): void => {
    if (done || finished.includes(index)) return
    sfx.unlock()
    setFinished((prev) => (prev.includes(index) ? prev : [...prev, index]))
    setSpark({ id: Date.now() + index, index })
    if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    sparkTimer.current = window.setTimeout(() => setSpark(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-le-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-le-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-le-play-speaker"
          aria-label="再听一遍做完小事提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-le-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-le-play-counter-icon">
          <BloomingFlower detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-le-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {tasks.map((task, i) => {
        const Art = task.Art
        const here = finished.includes(i)
        const next = i === stepsDone && !done
        return (
          <div
            key={i}
            className="ss-le-task"
            style={{ left: task.left, top: task.top } as CSSProperties}
          >
            <span className="ss-le-task-art" data-here={here ? 'true' : 'false'} aria-hidden>
              <Art />
            </span>
            <button
              type="button"
              className="ss-le-task-marker"
              data-here={here ? 'true' : 'false'}
              data-next={next ? 'true' : 'false'}
              disabled={done || here}
              aria-label={here ? `${task.label}，已经做完` : `${task.label}，点一下做完`}
              onClick={() => finish(i)}
            >
              <span className="ss-le-task-mark" aria-hidden>
                ?
              </span>
            </button>
            {spark && spark.index === i && (
              <span className="ss-le-task-spark" aria-hidden>
                <SparkleBurst playKey={spark.id} count={12} tone="white" />
              </span>
            )}
          </div>
        )
      })}

      {!done && stepsDone === 0 && tasks[0] && (
        <span
          className="ss-le-play-hint"
          style={{ left: tasks[0].left, top: tasks[0].top } as CSSProperties}
          aria-hidden
        >
          <HandPointer size={54} />
        </span>
      )}

      {done && (
        <span className="ss-le-play-celebrate" aria-live="polite">
          <span className="ss-le-play-celebrate-text">都做完啦！</span>
          <span className="ss-le-play-confetti" aria-hidden>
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
