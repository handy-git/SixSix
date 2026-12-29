import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Bee } from '../art/Bee'
import { Firefly } from '../art/Firefly'

/** 三只萤火虫：错开摆在计数器下方的安全区，互不遮挡 */
const FLIES = [
  { left: '24%', top: '56%' },
  { left: '50%', top: '63%' },
  { left: '70%', top: '55%' },
] as const

interface BurstFx {
  id: number
  index: number
}

/**
 * 玩：点亮小萤火虫。
 * 点一只萤火虫，它就透出暖黄的光并闪一下，旁边的小灯笼也跟着亮一截；三只都点亮后，萤火围着灯笼闪呀闪。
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
  const flies = FLIES.slice(0, goal)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const lightFly = (index: number): void => {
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
    <div className="ss-six-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-six-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-six-play-speaker"
          aria-label="再听一遍萤火虫提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-six-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-six-play-counter-icon">
          <Bee detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-six-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {/* 灯笼旁的暖光：点亮的萤火虫越多，光越亮 */}
      <span className="ss-six-play-lantern-glow" data-level={stepsDone} aria-hidden />

      {flies.map((fly, i) => {
        const lit = collected.includes(i)
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-six-play-fly"
            data-fly={i}
            data-lit={lit ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!lit && !next)}
            style={{ left: fly.left, top: fly.top } as CSSProperties}
            aria-label={lit ? `第 ${i + 1} 只萤火虫，已经点亮` : `第 ${i + 1} 只萤火虫，点一下点亮`}
            onClick={() => lightFly(i)}
          >
            <Firefly lit={lit} />
          </button>
        )
      })}

      {burst && flies[burst.index] && (
        <span
          key={burst.id}
          className="ss-six-play-burst"
          style={{ left: flies[burst.index]!.left, top: flies[burst.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={burst.id} count={12} tone="gold" />
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />

      {done && (
        <span className="ss-six-play-celebrate" aria-live="polite">
          <span className="ss-six-play-celebrate-text">萤火虫都亮啦！</span>
          <span className="ss-six-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
