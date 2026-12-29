import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { RainCloud } from '../art/RainCloud'
import { RainDrop } from '../art/RainDrop'

/** 三朵云朵挂在天空，依次放出小雨滴；避开左上角的步骤牌与顶部计数器 */
const CLOUDS = [
  { left: '26%', top: '27%' },
  { left: '50%', top: '31%' },
  { left: '74%', top: '27%' },
] as const

interface FallFx {
  id: number
  index: number
  x: number
  y: number
  dx: number
  dy: number
}

interface SplashFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：小雨滴往下落。
 * 点一朵云朵，挂着的小雨滴就掉下来，落进地面的水坑；三滴落完，水坑灌满，小狐狸开心地看着雨滴。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [fall, setFall] = useState<FallFx | null>(null)
  const [splash, setSplash] = useState<SplashFx | null>(null)
  const puddleRef = useRef<HTMLDivElement>(null)
  const fallTimer = useRef<number | null>(null)
  const splashTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (fallTimer.current) window.clearTimeout(fallTimer.current)
      if (splashTimer.current) window.clearTimeout(splashTimer.current)
    },
    [],
  )

  const pick = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (done || collected.includes(index)) return
    const cloudRect = event.currentTarget.getBoundingClientRect()
    const puddleRect = puddleRef.current?.getBoundingClientRect()
    const x = cloudRect.left + cloudRect.width / 2
    const y = cloudRect.top + cloudRect.height * 0.82
    const tx = puddleRect ? puddleRect.left + puddleRect.width / 2 : x
    const ty = puddleRect ? puddleRect.top + puddleRect.height / 2 : y
    const fx: FallFx = {
      id: Date.now() + index,
      index,
      x,
      y,
      dx: tx - x,
      dy: ty - y,
    }
    sfx.unlock()
    setFall(fx)
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    driver.dispatch({ type: 'playStep' })
    if (fallTimer.current) window.clearTimeout(fallTimer.current)
    fallTimer.current = window.setTimeout(() => {
      setFall(null)
      setSplash({ id: fx.id, x: tx, y: ty })
      if (splashTimer.current) window.clearTimeout(splashTimer.current)
      splashTimer.current = window.setTimeout(() => setSplash(null), 620)
    }, 820)
  }

  return (
    <div className="ss-down-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-down-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-down-play-speaker"
          aria-label="再听一遍放雨滴提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-down-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-down-play-counter-icon">
          <RainDrop detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-down-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {/* 地面水坑：随落下来的雨滴慢慢灌满 */}
      <div ref={puddleRef} className="ss-down-play-puddle" aria-hidden>
        <span
          className="ss-down-play-puddle-water"
          style={{ '--puddle-fill': `${0.32 + (stepsDone / Math.max(1, goal)) * 0.68}` } as CSSProperties}
        />
      </div>

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />

      {CLOUDS.map((cloud, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-down-play-cloud"
            data-collected={isCollected ? 'true' : 'false'}
            disabled={done || isCollected}
            style={{ left: cloud.left, top: cloud.top, '--cloud-delay': `${i * -0.9}s` } as CSSProperties}
            aria-label={isCollected ? `第 ${i + 1} 朵云朵，雨滴已经落下` : `点第 ${i + 1} 朵云朵，放下小雨滴`}
            onClick={(e) => pick(i, e)}
          >
            <RainCloud drop={!isCollected} />
          </button>
        )
      })}

      {fall && (
        <span
          className="ss-down-play-drop"
          style={{ left: fall.x, top: fall.y, '--fall-dx': `${fall.dx}px`, '--fall-dy': `${fall.dy}px` } as CSSProperties}
          aria-hidden
        >
          <RainDrop detailed={false} />
        </span>
      )}

      {splash && (
        <span className="ss-down-play-splash" style={{ left: splash.x, top: splash.y }} aria-hidden>
          <SparkleBurst playKey={splash.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-down-play-celebrate" aria-live="polite">
          <span className="ss-down-play-celebrate-text">雨滴落下来啦！</span>
          <span className="ss-down-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
