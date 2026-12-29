import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Bug, type BugVariant } from '../art/Bug'

/** 三片叶子散在草地上：左右下各一片，虫子藏在叶子下面 */
const LEAVES: Array<{ left: string; top: string; variant: BugVariant; label: string }> = [
  { left: '26%', top: '60%', variant: 'ladybug', label: '小瓢虫' },
  { left: '74%', top: '60%', variant: 'ant', label: '小蚂蚁' },
  { left: '50%', top: '80%', variant: 'caterpillar', label: '小毛毛虫' },
]

interface BurstFx {
  id: number
  index: number
}

/**
 * 玩：草地寻宝。
 * 点一点草地上的小叶子，藏在下面的小虫子就探出头、爬一小段；三只都找出来后，
 * 小虫子们一起爬到花旁边，撒花庆祝，跟着读一遍「虫」。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const burstTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)
  const leaves = LEAVES.slice(0, goal)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const peek = (index: number): void => {
    if (done || collected.includes(index)) return
    sfx.unlock()
    sfx.play('pop')
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    setBurst({ id: Date.now() + index, index })
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    burstTimer.current = window.setTimeout(() => setBurst(null), 700)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-insect-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-insect-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-insect-play-speaker"
          aria-label="再听一遍找虫子的提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-insect-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-insect-play-counter-icon">
          <Bug detailed={false} variant="ladybug" />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-insect-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {leaves.map((leaf, i) => {
        const lit = collected.includes(i)
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-insect-play-leaf"
            data-leaf={i}
            data-lit={lit ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!lit && !next)}
            style={{ left: leaf.left, top: leaf.top } as CSSProperties}
            aria-label={lit ? `第 ${i + 1} 个${leaf.label}，已经出来了` : `第 ${i + 1} 片小叶子，点一下找出下面的${leaf.label}`}
            onClick={() => peek(i)}
          >
            <span className="ss-insect-play-bug" aria-hidden>
              <Bug variant={leaf.variant} />
            </span>
            <span className="ss-insect-play-leaf-blade" aria-hidden>
              <i className="ss-insect-play-leaf-vein" />
            </span>
          </button>
        )
      })}

      {burst && leaves[burst.index] && (
        <span
          key={burst.id}
          className="ss-insect-play-burst"
          style={{ left: leaves[burst.index]!.left, top: leaves[burst.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={burst.id} count={12} tone="gold" />
        </span>
      )}

      {done && (
        <span className="ss-insect-play-celebrate" aria-live="polite">
          <span className="ss-insect-play-celebrate-text">三只小虫子都出来啦！</span>
          <span className="ss-insect-play-confetti" aria-hidden>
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
