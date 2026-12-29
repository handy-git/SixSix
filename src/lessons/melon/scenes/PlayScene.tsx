import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Melon } from '../art/Melon'

/** 三个小瓜挂在瓜藤上：左右错开，互不遮挡，都在计数器下方安全区 */
const MELONS = [
  { left: '32%', top: '58%' },
  { left: '52%', top: '66%' },
  { left: '70%', top: '58%' },
] as const

interface BurstFx {
  id: number
  index: number
}

/**
 * 玩：瓜藤上结小瓜。
 * 点一点藤上的小西瓜，它就鼓起来、成熟一圈；三个小瓜都长大，瓜叶张开，大西瓜稳稳躺在瓜田里。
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
  const melons = MELONS.slice(0, goal)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const growMelon = (index: number): void => {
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
    <div className="ss-melon-play" data-complete={done ? 'true' : 'false'} ref={sceneRef}>
      <div className="ss-wood-banner ss-play-banner ss-melon-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-melon-play-speaker"
          aria-label="再听一遍小瓜长大提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-melon-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-melon-play-counter-icon">
          <Melon detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-melon-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {melons.map((melon, i) => {
        const ripe = collected.includes(i)
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-melon-play-melon"
            data-melon={i}
            data-lit={ripe ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!ripe && !next)}
            style={{ left: melon.left, top: melon.top } as CSSProperties}
            aria-label={ripe ? `第 ${i + 1} 个小西瓜，已经长大` : `第 ${i + 1} 个小西瓜，点一下让它长大`}
            onClick={() => growMelon(i)}
          >
            <span className="ss-melon-play-melon-art" aria-hidden>
              <Melon />
            </span>
          </button>
        )
      })}

      {burst && melons[burst.index] && (
        <span
          key={burst.id}
          className="ss-melon-play-burst"
          style={{ left: melons[burst.index]!.left, top: melons[burst.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={burst.id} count={12} tone="gold" />
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />

      {done && (
        <span className="ss-melon-play-celebrate" aria-live="polite">
          <span className="ss-melon-play-celebrate-text">小西瓜长大啦！</span>
          <span className="ss-melon-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
