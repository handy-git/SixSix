import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Flower } from '../art/Flower'
import { Girl } from '../art/Girl'

/** 散在草地上的三朵小花，左右各留空，不挡小女孩 */
const SCATTER = [
  { left: '18%', top: '66%' },
  { left: '83%', top: '62%' },
  { left: '30%', top: '46%' },
] as const

const FLOWER_COLORS = ['#ff9ec4', '#ffd27a', '#9ecfff'] as const

interface SparkFx {
  id: number
}

/**
 * 玩：给小女孩戴花。
 * 依次点散在草地上的小花，小花飞到小女孩的发上，每戴一朵跟着读一遍「女」；三朵花都戴好，小女孩开心地笑起来。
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

  const addFlower = (index: number): void => {
    if (done || collected.includes(index)) return
    sfx.unlock()
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    setSpark({ id: Date.now() + index })
    if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    sparkTimer.current = window.setTimeout(() => setSpark(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-girl-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-girl-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-girl-play-speaker"
          aria-label="再听一遍戴花提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-girl-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-girl-play-counter-icon">
          <Flower detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-girl-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <Girl
        className="ss-girl-play-girl"
        mood={done ? 'happy' : 'look'}
        armPose={done ? 'up' : 'side'}
        flowers={stepsDone}
      />

      {/* 还没戴上的小花，依次点一下飞到发上 */}
      {SCATTER.map((pos, i) => {
        const isCollected = collected.includes(i)
        const next = i === stepsDone && !done
        if (isCollected) return null
        return (
          <button
            key={i}
            type="button"
            className="ss-girl-play-flower"
            data-next={next ? 'true' : 'false'}
            disabled={done || !next}
            style={{ left: pos.left, top: pos.top } as CSSProperties}
            aria-label={next ? `第 ${i + 1} 朵小花，点一下戴到小女孩发上` : `第 ${i + 1} 朵小花`}
            onClick={() => addFlower(i)}
          >
            <Flower color={FLOWER_COLORS[i]} />
          </button>
        )
      })}

      {!done && stepsDone === 0 && SCATTER[0] && (
        <span
          className="ss-girl-play-hint"
          style={{ left: SCATTER[0].left, top: SCATTER[0].top } as CSSProperties}
          aria-hidden
        >
          <HandPointer size={54} />
        </span>
      )}

      {spark && (
        <span className="ss-girl-play-spark" aria-hidden>
          <SparkleBurst playKey={spark.id} count={12} tone="white" />
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-girl-play-fox" />

      {done && (
        <span className="ss-girl-play-celebrate" aria-live="polite">
          <span className="ss-girl-play-celebrate-text">真好看！</span>
          <span className="ss-girl-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
