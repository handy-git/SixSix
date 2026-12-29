import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { PlayCloud } from '../art/PlayCloud'

/** 草地上等待送上天的小白云：左右错开，不挡小狐狸 */
const GROUND_CLOUDS = [
  { left: '22%', top: '74%' },
  { left: '50%', top: '82%' },
  { left: '78%', top: '73%' },
] as const

/** 飘上天后停靠的高空位置（避开顶部中央 18%–30% 的横幅/计数器区域） */
const SKY_SLOTS = [
  { left: '22%', top: '38%' },
  { left: '50%', top: '34%' },
  { left: '78%', top: '38%' },
] as const

const CLOUD_COLORS = ['#ffffff', '#f3f8ff', '#ffffff'] as const

interface SparkFx {
  id: number
  index: number
}

/**
 * 玩：送白云飘上天。
 * 点一点草地上的小白云，它就悠悠飘上蓝天停靠；三朵都上天后，白云在天上轻轻摇晃。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [spark, setSpark] = useState<SparkFx | null>(null)
  const sparkTimer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    },
    [],
  )

  const stepsDone = Math.min(steps, goal)

  const sendCloud = (index: number): void => {
    if (done || collected.includes(index)) return
    sfx.unlock()
    sfx.play('pop')
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    setSpark({ id: Date.now() + index, index })
    if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    sparkTimer.current = window.setTimeout(() => setSpark(null), 700)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-cloud-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-cloud-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-cloud-play-speaker"
          aria-label="再听一遍送白云提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-cloud-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-cloud-play-counter-icon">
          <PlayCloud color="#ffffff" />
        </span>
        <strong key={stepsDone} className="ss-cloud-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {/* 已经飘上天的白云 */}
      {collected.map((index) => {
        const slot = SKY_SLOTS[index] ?? SKY_SLOTS[0]!
        return (
          <span
            key={`sky-${index}`}
            className="ss-cloud-play-cloud-sky"
            style={{ left: slot.left, top: slot.top, '--cloud-delay': `${index * 0.18}s` } as CSSProperties}
            aria-hidden
          >
            <PlayCloud color={CLOUD_COLORS[index]!} />
          </span>
        )
      })}

      {/* 草地上等待送上天的小白云 */}
      {GROUND_CLOUDS.map((pos, i) => {
        const isCollected = collected.includes(i)
        if (isCollected) return null
        return (
          <button
            key={`ground-${i}`}
            type="button"
            className="ss-cloud-play-cloud"
            data-cloud={i}
            style={{ left: pos.left, top: pos.top, '--cloud-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 朵小白云，点一下送上天`}
            onClick={() => sendCloud(i)}
          >
            <PlayCloud color={CLOUD_COLORS[i]!} />
          </button>
        )
      })}

      {!done && stepsDone === 0 && (
        <span className="ss-cloud-play-hint" aria-hidden>
          <HandPointer size={54} />
        </span>
      )}

      {spark && GROUND_CLOUDS[spark.index] && (
        <span
          className="ss-cloud-play-spark"
          style={{ left: GROUND_CLOUDS[spark.index]!.left, top: GROUND_CLOUDS[spark.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={spark.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-cloud-play-celebrate" aria-live="polite">
          <span className="ss-cloud-play-celebrate-text">白云飘上天啦！</span>
          <span className="ss-cloud-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
