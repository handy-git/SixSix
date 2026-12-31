import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { LittlePerson } from '../art/LittlePerson'

/** 散在草地上的三个小人儿，左右各留空，不挡队伍 */
const SCATTER = [
  { left: '34%', top: '68%' },
  { left: '83%', top: '64%' },
  { left: '27%', top: '48%' },
] as const

/** 队伍排好后的站位：中间一排手拉手 */
const QUEUE = [
  { left: '39%', top: '72%' },
  { left: '50%', top: '72%' },
  { left: '61%', top: '72%' },
] as const

const TONES = ['#ff8a5c', '#5cb8e8', '#8fc95c'] as const

interface SparkFx {
  id: number
  index: number
}

/**
 * 玩：一家人排排队。
 * 依次点散在草地上的小人儿，他们走到中间排好队、手拉手；每牵进一个，跟着读一遍「人」，三人排齐后一起欢呼。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [spark, setSpark] = useState<SparkFx | null>(null)
  const sparkTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    },
    [],
  )

  const join = (index: number): void => {
    if (done || collected.includes(index)) return
    sfx.unlock()
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    setSpark({ id: Date.now() + index, index })
    if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    sparkTimer.current = window.setTimeout(() => setSpark(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-person-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-person-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-person-play-speaker"
          aria-label="再听一遍排队提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-person-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-person-play-counter-icon">
          <LittlePerson armPose="up" />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-person-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {/* 已经排进队伍的小人儿 */}
      {collected.map((personIndex, slotIndex) => (
        <span
          key={`queue-${personIndex}`}
          className="ss-person-play-queue"
          style={{ left: QUEUE[slotIndex]!.left, top: QUEUE[slotIndex]!.top } as CSSProperties}
          aria-hidden
        >
          <LittlePerson tone={TONES[personIndex]} armPose="side" mood={done ? 'happy' : 'look'} />
        </span>
      ))}

      {/* 还没排队的散小人儿，依次点一下牵进队伍 */}
      {SCATTER.map((pos, i) => {
        const isCollected = collected.includes(i)
        const next = i === stepsDone && !done
        if (isCollected) return null
        return (
          <button
            key={i}
            type="button"
            className="ss-person-play-step"
            data-next={next ? 'true' : 'false'}
            disabled={done || !next}
            style={{ left: pos.left, top: pos.top } as CSSProperties}
            aria-label={next ? `第 ${i + 1} 个小人儿，点一下排进队伍` : `第 ${i + 1} 个小人儿`}
            onClick={() => join(i)}
          >
            <LittlePerson tone={TONES[i]} armPose={next ? 'up' : 'side'} />
          </button>
        )
      })}

      {!done && stepsDone === 0 && SCATTER[0] && (
        <span
          className="ss-person-play-hint"
          style={{ left: SCATTER[0].left, top: SCATTER[0].top } as CSSProperties}
          aria-hidden
        >
          <HandPointer size={54} />
        </span>
      )}

      {spark && QUEUE[spark.index] && (
        <span
          key={spark.id}
          className="ss-person-play-spark"
          style={{ left: QUEUE[spark.index]!.left, top: QUEUE[spark.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={spark.id} count={12} tone="white" />
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-person-play-fox" />

      {done && (
        <span className="ss-person-play-celebrate" aria-live="polite">
          <span className="ss-person-play-celebrate-text">排好队啦！</span>
          <span className="ss-person-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
