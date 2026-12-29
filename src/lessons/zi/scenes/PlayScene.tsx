import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Seed } from '../art/Seed'

/** 三粒种子埋在泥土畦里：排成一排，避开左下角小狐狸 */
const PLAY_SEEDS = [
  { left: '36%', top: '64%' },
  { left: '52%', top: '72%' },
  { left: '68%', top: '62%' },
] as const

interface Fx {
  id: number
  x: number
  y: number
}

/**
 * 玩：给种子浇水，看着发芽。
 * 点一点泥土里的种子，水滴落下来浇到种子上，种子破土长出嫩芽；每浇一粒，跟着读一遍“子”，
 * 三粒都发芽后小菜园一片新绿，撒花庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<Fx | null>(null)
  const [drop, setDrop] = useState<Fx | null>(null)
  const fxTimer = useRef<number | null>(null)

  const seeds = PLAY_SEEDS.slice(0, goal)
  const nextIndex = seeds.findIndex((_, i) => !collected.includes(i))

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const water = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || done) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const fx: Fx = { id: Date.now() + index, x, y }
    setDrop(fx)
    setBurst(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => {
      setDrop(null)
      setBurst(null)
    }, 780)
  }

  return (
    <div className="ss-zi-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍浇水发芽提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-zi-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <Seed detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-zi-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      {seeds.map((seed, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-zi-play-seed"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: seed.left, top: seed.top, '--seed-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 粒种子，点一点浇水`}
            onClick={(e) => water(i, e)}
          >
            {nextIndex === i && <span className="ss-zi-play-seed-ring" aria-hidden />}
            <Seed sprout={isCollected} />
          </button>
        )
      })}

      {drop && (
        <span className="ss-zi-play-drop" style={{ left: drop.x, top: drop.y }} aria-hidden>
          <svg viewBox="0 0 24 34" className="ss-zi-play-drop-icon">
            <path d="M12 2 C 16 10, 20 14, 20 21 A 8 8 0 0 1 4 21 C 4 14, 8 10, 12 2 Z" fill="#6ec6f2" />
            <ellipse cx="9" cy="21" rx="2.4" ry="3.4" fill="#bfe8fb" opacity="0.85" />
          </svg>
        </span>
      )}

      {burst && (
        <span className="ss-zi-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={12} />
        </span>
      )}

      {done && (
        <span className="ss-zi-play-celebrate" aria-live="polite">
          <span className="ss-zi-play-celebrate-text">小种子发芽啦！记住「子」</span>
          <span className="ss-zi-play-confetti" aria-hidden>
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
