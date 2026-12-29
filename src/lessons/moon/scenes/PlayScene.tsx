import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { CloudPuff } from '../art/CloudPuff'
import { Moon } from '../art/Moon'

/** 三朵小云挡在月牙前面：位置错开，互不遮挡 */
const CLOUDS = [
  { left: '28%', top: '36%' },
  { left: '70%', top: '33%' },
  { left: '56%', top: '45%' },
] as const

interface BurstFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：拨开挡月亮的云。
 * 点一点云团，它就飘走淡出；每拨开一朵月亮露多一点，三朵都散开后月亮亮起来。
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

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const chaseCloud = (index: number): void => {
    if (done || collected.includes(index)) return
    const el = sceneRef.current?.querySelector(`[data-cloud="${index}"]`)
    let x = 0
    let y = 0
    if (el) {
      const rect = el.getBoundingClientRect()
      x = rect.left + rect.width / 2
      y = rect.top + rect.height / 2
    }
    sfx.unlock()
    sfx.play('pop')
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    setBurst({ id: Date.now() + index, x, y })
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    burstTimer.current = window.setTimeout(() => setBurst(null), 700)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-moon-play" data-complete={done ? 'true' : 'false'} ref={sceneRef}>
      <div className="ss-wood-banner ss-play-banner ss-moon-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-moon-play-speaker"
          aria-label="再听一遍月亮提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-moon-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-moon-play-counter-icon">
          <Moon detailed={false} face={false} />
        </span>
        <strong key={steps} className="ss-moon-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      {CLOUDS.map((cloud, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-moon-play-cloud"
            data-cloud={i}
            data-collected={isCollected ? 'true' : 'false'}
            style={{ left: cloud.left, top: cloud.top, '--cloud-delay': `${i * -0.6}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 朵云，点一下拨开`}
            onClick={() => chaseCloud(i)}
          >
            <CloudPuff />
          </button>
        )
      })}

      {burst && (
        <span className="ss-moon-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={12} tone="gold" />
        </span>
      )}

      {done && (
        <span className="ss-moon-play-celebrate" aria-live="polite">
          <span className="ss-moon-play-celebrate-text">月亮出来啦！</span>
          <span className="ss-moon-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
