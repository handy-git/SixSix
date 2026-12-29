import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Berry } from '../art/Berry'
import { BerryBowl } from '../art/BerryBowl'

/** 五颗小红浆果散在木碗周围，点一颗拿走一颗，碗里越来越少 */
const BERRIES = [
  { left: '38%', top: '58%' },
  { left: '50%', top: '52%' },
  { left: '62%', top: '58%' },
  { left: '44%', top: '68%' },
  { left: '57%', top: '68%' },
] as const

interface BurstFx {
  id: number
  index: number
}

/**
 * 玩：浆果变少。
 * 小碗里有五颗红浆果，点一下拿走一颗，果子就蹦着飞开；拿走三颗后，碗里剩下的越来越少。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [taken, setTaken] = useState<number[]>([])
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const burstTimer = useRef<number | null>(null)

  const berries = BERRIES.slice(0, goal)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const takeBerry = (index: number): void => {
    if (done || taken.includes(index)) return
    sfx.unlock()
    sfx.play('pop')
    setTaken((prev) => (prev.includes(index) ? prev : [...prev, index]))
    setBurst({ id: Date.now() + index, index })
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    burstTimer.current = window.setTimeout(() => setBurst(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-few-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-few-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-few-play-speaker"
          aria-label="再听一遍拿浆果提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-few-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-few-play-counter-icon">
          <BerryBowl detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-few-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <div className="ss-few-play-bowl" aria-hidden>
        <BerryBowl />
      </div>

      {berries.map((pos, i) => {
        const gone = taken.includes(i)
        return (
          <div
            key={i}
            className="ss-few-play-spot"
            style={{ left: pos.left, top: pos.top, '--berry-delay': `${i * -0.7}s` } as CSSProperties}
          >
            <button
              type="button"
              className="ss-few-play-berry"
              data-gone={gone ? 'true' : 'false'}
              disabled={done || gone}
              aria-label={gone ? `第 ${i + 1} 颗浆果，已经拿走` : `第 ${i + 1} 颗小红浆果，点一下拿走`}
              onClick={() => takeBerry(i)}
            >
              <Berry />
            </button>
            {burst && burst.index === i && (
              <span className="ss-few-play-burst" aria-hidden>
                <SparkleBurst playKey={burst.id} count={12} tone="white" />
              </span>
            )}
          </div>
        )
      })}

      {done && (
        <span className="ss-few-play-celebrate" aria-live="polite">
          <span className="ss-few-play-celebrate-text">果子变少啦！</span>
          <span className="ss-few-play-confetti" aria-hidden>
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
