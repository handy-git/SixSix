import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Chest } from '../art/Chest'
import { Ball, Bear, Star } from '../art/Treasures'

/** 三件小宝贝散在草地上：左半区，不挡宝箱 */
const TREASURES = [
  { left: '26%', top: '74%', Art: Bear },
  { left: '40%', top: '82%', Art: Ball },
  { left: '53%', top: '72%', Art: Star },
] as const

interface BurstFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：宝箱里有什么。
 * 点一点草地上的小宝贝，它就跳进宝箱里；放进三件宝贝后宝箱掀开，里面全是宝贝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const putIn = (index: number): void => {
    if (done || collected.includes(index)) return
    sfx.unlock()
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    const chest = sceneRef.current?.querySelector('.ss-have-play-chest')
    if (chest) {
      const rect = chest.getBoundingClientRect()
      setBurst({ id: Date.now(), x: rect.left + rect.width / 2, y: rect.top + rect.height * 0.16 })
    }
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-have-play" data-complete={done ? 'true' : 'false'} ref={sceneRef}>
      <div className="ss-wood-banner ss-play-banner ss-have-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-have-play-speaker"
          aria-label="再听一遍宝箱提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-have-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-have-play-counter-icon">
          <Star />
        </span>
        <strong key={steps} className="ss-have-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-have-play-fox" />

      <div className="ss-have-play-chest-wrap">
        <Chest className="ss-have-play-chest" open={done} />
      </div>

      {TREASURES.map(({ left, top, Art }, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-have-play-treasure"
            data-treasure={i}
            data-collected={isCollected ? 'true' : 'false'}
            style={{ left, top, '--treasure-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 件小宝贝，点一点放进宝箱`}
            onClick={() => putIn(i)}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !done && !isCollected) {
                e.preventDefault()
                putIn(i)
              }
            }}
          >
            <Art />
          </button>
        )
      })}

      {burst && (
        <span className="ss-have-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={12} tone="gold" />
        </span>
      )}

      {done && (
        <span className="ss-have-play-celebrate" aria-live="polite">
          <span className="ss-have-play-celebrate-text">宝箱里有宝贝啦！</span>
          <span className="ss-have-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}

      {/* 宝箱打开的小进度：三段星光表示已经放进几件宝贝 */}
      <span className="ss-have-play-level" aria-hidden>
        {Array.from({ length: goal }, (_, i) => (
          <i key={i} data-filled={i < Math.min(steps, goal) ? 'true' : 'false'} />
        ))}
      </span>
    </div>
  )
}
