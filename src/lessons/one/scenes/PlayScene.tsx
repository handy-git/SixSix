import { useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Star } from '../art/Star'

/** 三颗小星星在夜空中的位置：左右留空，不挡木牌和狐狸 */
const STARS = [
  { left: '34%', top: '30%' },
  { left: '55%', top: '22%' },
  { left: '72%', top: '38%' },
] as const

interface BurstFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：点亮小星星。
 * 夜空中三颗还没亮的小星星，点一颗就点亮一颗并撒星花；三颗都亮了，夜空就亮晶晶啦。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [lit, setLit] = useState<number[]>([])
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const burstTimer = useRef<number | null>(null)

  const stars = STARS.slice(0, goal)

  const lightUp = (index: number, el: HTMLElement): void => {
    if (done || lit.includes(index)) return
    sfx.unlock()
    sfx.play('pop')
    const rect = el.getBoundingClientRect()
    setBurst({ id: Date.now() + index, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
    setLit((prev) => (prev.includes(index) ? prev : [...prev, index]))
    driver.dispatch({ type: 'playStep' })
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    burstTimer.current = window.setTimeout(() => setBurst(null), 760)
  }

  return (
    <div className="ss-one-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍点亮星星提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-one-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-one-play-counter-icon">
          <Star detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-one-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      {stars.map((star, i) => {
        const isLit = lit.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-one-play-star"
            data-lit={isLit ? 'true' : 'false'}
            style={{ left: star.left, top: star.top, '--star-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={isLit ? `第 ${i + 1} 颗星星，已经点亮` : `点亮第 ${i + 1} 颗小星星`}
            onClick={(e) => lightUp(i, e.currentTarget)}
          >
            <Star />
          </button>
        )
      })}

      {burst && (
        <span className="ss-one-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} tone="gold" />
        </span>
      )}

      {done && (
        <span className="ss-one-play-celebrate" aria-live="polite">
          <span className="ss-one-play-celebrate-text">星星都亮啦！</span>
          <span className="ss-one-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-one-play-fox" />
    </div>
  )
}
