import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Clock } from '../art/Clock'

/** 三枚小光斑绕在挂钟周围：位置错开，互不遮挡，全部在计数器下方安全区 */
const SPOTS = [
  { left: '30%', top: '40%' },
  { left: '70%', top: '40%' },
  { left: '50%', top: '68%' },
] as const

interface BurstFx {
  id: number
  index: number
}

/**
 * 玩：中午拨时钟。
 * 点一点绕着挂钟的小光斑，它就点亮闪一下，时钟旁的进度也往前走一格；三枚光斑都亮了，指针正好指到十二点，正午啦。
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
  const spots = SPOTS.slice(0, goal)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const lightSpot = (index: number): void => {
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
    <div className="ss-noon-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-noon-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-noon-play-speaker"
          aria-label="再听一遍拨时钟提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-noon-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-noon-play-counter-icon">
          <Clock detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-noon-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {/* 挂钟：随点亮的光斑逐格走完进度 */}
      <span className="ss-noon-play-clock" data-level={stepsDone} aria-hidden>
        <Clock />
      </span>

      {spots.map((spot, i) => {
        const lit = collected.includes(i)
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-noon-play-spot"
            data-spot={i}
            data-lit={lit ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!lit && !next)}
            style={{ left: spot.left, top: spot.top } as CSSProperties}
            aria-label={lit ? `第 ${i + 1} 枚光斑，已经点亮` : `第 ${i + 1} 枚光斑，点一下点亮`}
            onClick={() => lightSpot(i)}
          >
            <i className="ss-noon-play-spot-star" />
          </button>
        )
      })}

      {burst && spots[burst.index] && (
        <span
          key={burst.id}
          className="ss-noon-play-burst"
          style={{ left: spots[burst.index]!.left, top: spots[burst.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={burst.id} count={12} tone="gold" />
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />

      {done && (
        <span className="ss-noon-play-celebrate" aria-live="polite">
          <span className="ss-noon-play-celebrate-text">中午到啦！</span>
          <span className="ss-noon-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
