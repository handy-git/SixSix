import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Bulb } from '../art/Bulb'

/** 三盏小灯泡挂在电线上：位置错开，互不遮挡，也不压顶部计数器 */
const BULBS = [
  { left: '30%', top: '37%' },
  { left: '50%', top: '33%' },
  { left: '70%', top: '37%' },
] as const

interface BurstFx {
  id: number
  index: number
}

/**
 * 玩：点亮小灯泡。
 * 点一挂着的小灯泡，它就亮起来闪一下；三盏都亮了，屋里暖黄一片，跟着读一遍「电」。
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
  const bulbs = BULBS.slice(0, goal)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const lightBulb = (index: number): void => {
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
    <div className="ss-electric-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-electric-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-electric-play-speaker"
          aria-label="再听一遍点亮灯泡提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-electric-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-electric-play-counter-icon">
          <Bulb detailed={false} lit={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-electric-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {/* 挂灯泡的电线 */}
      <svg className="ss-electric-play-wire" viewBox="0 0 1280 260" preserveAspectRatio="none" aria-hidden>
        <path d="M120 40 C 360 110, 620 110, 880 70 C 1010 50, 1140 50, 1200 60" fill="none" stroke="#7a4a1c" strokeWidth="7" strokeLinecap="round" />
      </svg>

      {bulbs.map((bulb, i) => {
        const lit = collected.includes(i)
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-electric-play-bulb"
            data-bulb={i}
            data-lit={lit ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!lit && !next)}
            style={{ left: bulb.left, top: bulb.top } as CSSProperties}
            aria-label={lit ? `第 ${i + 1} 盏灯泡，已经点亮` : `第 ${i + 1} 盏灯泡，点一下点亮`}
            onClick={() => lightBulb(i)}
          >
            <span className="ss-electric-play-string" aria-hidden />
            <Bulb lit={lit} />
          </button>
        )
      })}

      {burst && bulbs[burst.index] && (
        <span
          key={burst.id}
          className="ss-electric-play-burst"
          style={{ left: bulbs[burst.index]!.left, top: bulbs[burst.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={burst.id} count={12} tone="gold" />
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />

      {done && (
        <span className="ss-electric-play-celebrate" aria-live="polite">
          <span className="ss-electric-play-celebrate-text">小灯泡都亮啦！</span>
          <span className="ss-electric-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
