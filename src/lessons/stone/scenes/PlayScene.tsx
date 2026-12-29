import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Pebble } from '../art/Pebble'

/** 三颗散在草地上的小石子：都放在计数器下方的安全区，不挡顶部横幅 */
const PEBBLES = [
  { left: '38%', top: '72%' },
  { left: '50%', top: '84%' },
  { left: '61%', top: '70%' },
] as const

/** 堆好的小石堆在右侧，狐狸在左侧，互不遮挡 */
const CAIRN = { left: '78%', top: '66%' } as const

interface SparkFx {
  id: number
  index: number
}

/**
 * 玩：捡石子堆石堆。
 * 依次点草地上的三颗小石子，每捡到一颗，小石堆就多垒一块，引擎读一遍「石」，垒满三颗就完成。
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
  const pebbles = PEBBLES.slice(0, goal)

  useEffect(
    () => () => {
      if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    },
    [],
  )

  const pickUp = (index: number): void => {
    if (done || collected.includes(index) || index !== stepsDone) return
    sfx.unlock()
    sfx.play('pop')
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    setSpark({ id: Date.now() + index, index })
    if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    sparkTimer.current = window.setTimeout(() => setSpark(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-stone-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-stone-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-stone-play-speaker"
          aria-label="再听一遍捡石子提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-stone-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-stone-play-counter-icon">
          <Pebble detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-stone-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-stone-play-fox" />

      {/* 垒起来的小石堆：下宽上窄，每捡到一块多一层 */}
      <span
        className="ss-stone-play-cairn"
        style={{ left: CAIRN.left, top: CAIRN.top } as CSSProperties}
        aria-hidden
      >
        {collected.slice(0, goal).map((_, i) => (
          <span
            key={i}
            className="ss-stone-play-cairn-rock"
            data-layer={i}
          >
            <Pebble detailed={false} />
          </span>
        ))}
      </span>

      {pebbles.map((pos, i) => {
        const isCollected = collected.includes(i)
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-stone-play-pebble"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || isCollected}
            style={{ left: pos.left, top: pos.top, '--pebble-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={isCollected ? `第 ${i + 1} 颗小石子，已经捡到石堆` : `第 ${i + 1} 颗小石子，点一下捡到石堆`}
            onClick={() => pickUp(i)}
          >
            <Pebble />
          </button>
        )
      })}

      {spark && pebbles[spark.index] && (
        <span
          key={spark.id}
          className="ss-stone-play-spark"
          style={{ left: pebbles[spark.index]!.left, top: pebbles[spark.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={spark.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-stone-play-celebrate" aria-live="polite">
          <span className="ss-stone-play-celebrate-text">石堆垒好啦！</span>
          <span className="ss-stone-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
