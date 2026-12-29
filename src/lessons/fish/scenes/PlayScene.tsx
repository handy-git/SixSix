import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Fish } from '../art/Fish'
import { FoodPellet } from '../art/FoodPellet'

/** 三粒鱼食的位置：都放在计数器下方安全区，左右散开，不挡顶部中央 */
const PELLETS = [
  { left: '57%', top: '56%' },
  { left: '77%', top: '66%' },
  { left: '45%', top: '75%' },
] as const

interface BurstFx {
  id: number
  x: number
  y: number
}

/**
 * 玩（鱼字包）：池塘喂小鱼。
 * 点一点水面上的鱼食，小鱼就游过来吃掉；喂完三粒，小鱼开心地吐泡泡。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const burstTimer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const feed = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (done || collected.includes(index)) return
    const rect = event.currentTarget.getBoundingClientRect()
    const fx: BurstFx = {
      id: Date.now() + index,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    }
    sfx.unlock()
    sfx.play('pop')
    setBurst(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    burstTimer.current = window.setTimeout(() => setBurst(null), 700)
  }

  return (
    <div className="ss-fish-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-fish-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-fish-play-speaker"
          aria-label="再听一遍喂小鱼提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-fish-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-fish-play-counter-icon">
          <FoodPellet />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-fish-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <Fish pose={done ? 'happy' : 'wait'} className="ss-fish-play-fish" />

      {PELLETS.map((pellet, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-fish-play-pellet"
            data-collected={isCollected ? 'true' : 'false'}
            style={{ left: pellet.left, top: pellet.top, '--pellet-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 粒鱼食，点一下喂给小鱼`}
            onClick={(e) => feed(i, e)}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !done && !isCollected) {
                e.preventDefault()
                const rect = e.currentTarget.getBoundingClientRect()
                sfx.unlock()
                sfx.play('pop')
                setBurst({ id: Date.now() + i, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
                setCollected((prev) => [...prev, i])
                driver.dispatch({ type: 'playStep' })
              }
            }}
          >
            <FoodPellet />
          </button>
        )
      })}

      {burst && (
        <span className="ss-fish-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-fish-play-celebrate" aria-live="polite">
          <span className="ss-fish-play-celebrate-text">小鱼吃饱啦！</span>
          <span className="ss-fish-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
