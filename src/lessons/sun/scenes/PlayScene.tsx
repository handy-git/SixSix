import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Sun } from '../art/Sun'

/** 三束霞光绕在太阳周围：位置错开，互不遮挡 */
const BEAMS = [
  { left: '29%', top: '38%' },
  { left: '57%', top: '36%' },
  { left: '43%', top: '27%' },
] as const

interface BurstFx {
  id: number
  index: number
}

/**
 * 玩：日出东升。
 * 点一点绕着太阳的霞光，它就点亮闪一下，太阳也从山后往上升一截；三束霞光都亮了，太阳完整跳出山顶，金光灿灿。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const burstTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)
  const beams = BEAMS.slice(0, goal)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const lightBeam = (index: number): void => {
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
    <div className="ss-sun-play" data-complete={done ? 'true' : 'false'} ref={sceneRef}>
      <div className="ss-wood-banner ss-play-banner ss-sun-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-sun-play-speaker"
          aria-label="再听一遍日出提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-sun-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-sun-play-counter-icon">
          <Sun detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-sun-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {/* 太阳：随点亮的霞光从山后往上升 */}
      <span className="ss-sun-play-sun" data-level={stepsDone} aria-hidden>
        <Sun />
      </span>

      {/* 前景小山丘，挡住太阳下半截 */}
      <svg className="ss-sun-play-hill" viewBox="0 0 1280 220" preserveAspectRatio="none" aria-hidden>
        <path d="M0 90 C 220 20, 420 60, 640 56 C 860 52, 1060 16, 1280 84 L 1280 220 L 0 220 Z" fill="#4ea239" />
        <path d="M0 130 C 260 70, 520 100, 760 92 C 980 84, 1140 60, 1280 118 L 1280 220 L 0 220 Z" fill="#3f8f34" opacity="0.85" />
      </svg>

      {beams.map((beam, i) => {
        const lit = collected.includes(i)
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-sun-play-beam"
            data-beam={i}
            data-lit={lit ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!lit && !next)}
            style={{ left: beam.left, top: beam.top } as CSSProperties}
            aria-label={lit ? `第 ${i + 1} 束霞光，已经点亮` : `第 ${i + 1} 束霞光，点一下点亮`}
            onClick={() => lightBeam(i)}
          >
            <i className="ss-sun-play-beam-ray" />
          </button>
        )
      })}

      {burst && beams[burst.index] && (
        <span
          key={burst.id}
          className="ss-sun-play-burst"
          style={{ left: beams[burst.index]!.left, top: beams[burst.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={burst.id} count={12} tone="gold" />
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />

      {done && (
        <span className="ss-sun-play-celebrate" aria-live="polite">
          <span className="ss-sun-play-celebrate-text">太阳升起来啦！</span>
          <span className="ss-sun-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
