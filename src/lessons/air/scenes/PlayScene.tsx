import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Balloon } from '../art/Balloon'

/** 三只小气球拴在草地上：中间一只略高、优先高亮 */
const BALLOONS = [
  { left: '30%', top: '50%', tone: 'rose' as const, big: false },
  { left: '52%', top: '42%', tone: 'blue' as const, big: true },
  { left: '74%', top: '50%', tone: 'lemon' as const, big: false },
]

interface BurstFx {
  id: number
  x: number
  y: number
}

/**
 * 玩（气字包）：松开拴住的小气球。
 * 点一下气球，松开手它就晃悠悠飞上天；三只气球都飞走，草地上的微风也跟着吹起来。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [released, setReleased] = useState<number[]>([])
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const fxTimer = useRef<number | null>(null)

  const balloons = BALLOONS.slice(0, goal)
  const nextIndex = balloons.findIndex((_, i) => !released.includes(i))

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const release = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (released.includes(index) || done) return
    const rect = event.currentTarget.getBoundingClientRect()
    const fx: BurstFx = {
      id: Date.now() + index,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height * 0.3,
    }
    setBurst(fx)
    setReleased((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setBurst(null), 760)
  }

  return (
    <div className="ss-air-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍放气球提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-air-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <Balloon tone="rose" detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-air-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      {balloons.map((balloon, i) => {
        const isReleased = released.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-air-play-balloon"
            data-big={balloon.big ? 'true' : 'false'}
            data-released={isReleased ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: balloon.left, top: balloon.top, '--balloon-delay': `${i * 0.5}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 只小气球，点一下松开手让它飞上天`}
            onClick={(e) => release(i, e)}
          >
            {nextIndex === i && <span className="ss-air-play-balloon-ring" aria-hidden />}
            <Balloon tone={balloon.tone} />
          </button>
        )
      })}

      {burst && (
        <span className="ss-air-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {done && (
        <span className="ss-air-play-celebrate" aria-live="polite">
          <span className="ss-air-play-celebrate-text">气球飞上天啦！记住「气」</span>
          <span className="ss-air-play-confetti" aria-hidden>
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
