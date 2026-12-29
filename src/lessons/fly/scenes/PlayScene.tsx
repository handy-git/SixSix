import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Bird } from '../art/Bird'

/** 三只小鸟停在枝头：位置错开，互不遮挡，都在计数器下方安全区 */
const BIRDS = [
  { left: '24%', top: '46%' },
  { left: '50%', top: '40%' },
  { left: '76%', top: '46%' },
] as const

interface BurstFx {
  id: number
  index: number
}

/**
 * 玩：林间小鸟。
 * 点一点停在枝头的小鸟，它扇扇翅膀飞向远方；三只小鸟都飞走了，天空一下子热闹起来。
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
  const birds = BIRDS.slice(0, goal)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const releaseBird = (index: number): void => {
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
    <div className="ss-fly-play" data-complete={done ? 'true' : 'false'} ref={sceneRef}>
      <div className="ss-wood-banner ss-play-banner ss-fly-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-fly-play-speaker"
          aria-label="再听一遍小鸟提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-fly-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-fly-play-counter-icon">
          <Bird detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-fly-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {/* 枝头：横贯画面中部，托住三只小鸟 */}
      <svg className="ss-fly-play-branch" viewBox="0 0 1280 120" preserveAspectRatio="none" aria-hidden>
        <path d="M120 78 C 360 62, 620 82, 880 66 C 1020 58, 1140 62, 1200 70" fill="none" stroke="#8a5a2b" strokeWidth="18" strokeLinecap="round" />
        <path d="M430 70 C 420 48, 406 36, 388 30" fill="none" stroke="#8a5a2b" strokeWidth="10" strokeLinecap="round" />
        <ellipse cx="382" cy="28" rx="26" ry="14" fill="#5fa843" transform="rotate(-24 382 28)" />
        <ellipse cx="820" cy="62" rx="24" ry="13" fill="#6fbd52" transform="rotate(-14 820 62)" />
      </svg>

      {birds.map((bird, i) => {
        const flown = collected.includes(i)
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-fly-play-bird"
            data-bird={i}
            data-flown={flown ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!flown && !next)}
            style={{ left: bird.left, top: bird.top } as CSSProperties}
            aria-label={flown ? `第 ${i + 1} 只小鸟，已经飞走` : `第 ${i + 1} 只小鸟，点一下让它飞走`}
            onClick={() => releaseBird(i)}
          >
            <span className="ss-fly-play-bird-art">
              <Bird />
            </span>
          </button>
        )
      })}

      {burst && birds[burst.index] && (
        <span
          key={burst.id}
          className="ss-fly-play-burst"
          style={{ left: birds[burst.index]!.left, top: birds[burst.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={burst.id} count={12} tone="gold" />
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />

      {done && (
        <span className="ss-fly-play-celebrate" aria-live="polite">
          <span className="ss-fly-play-celebrate-text">小鸟飞起来啦！</span>
          <span className="ss-fly-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
