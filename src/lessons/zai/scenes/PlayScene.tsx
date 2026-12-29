import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Bird } from '../art/Bird'
import { Fish } from '../art/Fish'
import { Rabbit } from '../art/Rabbit'

/** 三个小动物在的地方：小兔在花旁草地，小鸟在大树下，小鱼在池塘边 */
const HOMES = [
  { left: '33%', top: '60%' },
  { left: '53%', top: '52%' },
  { left: '78%', top: '62%' },
] as const

const ANIMALS = [Rabbit, Bird, Fish] as const

interface SparkFx {
  id: number
  index: number
}

/**
 * 玩：小动物在哪里。
 * 点一点草丛标记，小动物就出现在自己在的地方；送齐三只后一起撒花庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [spark, setSpark] = useState<SparkFx | null>(null)
  const sparkTimer = useRef<number | null>(null)

  const homes = HOMES.slice(0, goal)
  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    },
    [],
  )

  const place = (index: number): void => {
    if (done || collected.includes(index)) return
    sfx.unlock()
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    setSpark({ id: Date.now() + index, index })
    if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    sparkTimer.current = window.setTimeout(() => setSpark(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-zai-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-zai-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-zai-play-speaker"
          aria-label="再听一遍送小动物提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-zai-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-zai-play-counter-icon">
          <Rabbit detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-zai-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {homes.map((pos, i) => {
        const Animal = ANIMALS[i] ?? Rabbit
        const here = collected.includes(i)
        const next = i === stepsDone && !done
        return (
          <div
            key={i}
            className="ss-zai-home"
            style={{ left: pos.left, top: pos.top } as CSSProperties}
          >
            <span className="ss-zai-home-animal" data-here={here ? 'true' : 'false'} aria-hidden>
              <Animal />
            </span>
            <button
              type="button"
              className="ss-zai-home-marker"
              data-here={here ? 'true' : 'false'}
              data-next={next ? 'true' : 'false'}
              disabled={done || here}
              aria-label={here ? `第 ${i + 1} 只小动物已经找到` : `第 ${i + 1} 个草丛，点一下找小动物`}
              onClick={() => place(i)}
            >
              <i className="ss-zai-marker-tuft" aria-hidden>
                <i />
                <i />
                <i />
              </i>
            </button>
            {spark && spark.index === i && (
              <span className="ss-zai-home-spark" aria-hidden>
                <SparkleBurst playKey={spark.id} count={12} tone="white" />
              </span>
            )}
          </div>
        )
      })}

      {!done && stepsDone === 0 && homes[0] && (
        <span
          className="ss-zai-play-hint"
          style={{ left: homes[0].left, top: homes[0].top } as CSSProperties}
          aria-hidden
        >
          <HandPointer size={54} />
        </span>
      )}

      {done && (
        <span className="ss-zai-play-celebrate" aria-live="polite">
          <span className="ss-zai-play-celebrate-text">都找到啦！</span>
          <span className="ss-zai-play-confetti" aria-hidden>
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
