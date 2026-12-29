import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Kitten } from '../art/Kitten'
import { YarnBall } from '../art/YarnBall'

/** 三只绒线球散在草坡上，小猫咪就躲在后面 */
const BALLS = [
  { left: '27%', top: '60%' },
  { left: '45%', top: '72%' },
  { left: '62%', top: '58%' },
] as const

interface BurstFx {
  id: number
  index: number
}

/**
 * 玩：找小猫咪。
 * 三只小猫咪躲在绒线球后面，点一下绒线球它就滚开，小猫咪蹦出来；找齐三只就听一遍「小」。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const burstTimer = useRef<number | null>(null)

  const balls = BALLS.slice(0, goal)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const reveal = (index: number): void => {
    if (done || collected.includes(index)) return
    sfx.unlock()
    sfx.play('pop')
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    setBurst({ id: Date.now() + index, index })
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    burstTimer.current = window.setTimeout(() => setBurst(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-small-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-small-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-small-play-speaker"
          aria-label="再听一遍找小猫咪提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-small-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-small-play-counter-icon">
          <Kitten detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-small-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      {balls.map((pos, i) => {
        const found = collected.includes(i)
        return (
          <div
            key={i}
            className="ss-small-play-spot"
            style={{ left: pos.left, top: pos.top, '--spot-delay': `${i * -0.7}s` } as CSSProperties}
          >
            <button
              type="button"
              className="ss-small-play-ball"
              data-found={found ? 'true' : 'false'}
              disabled={done || found}
              aria-label={found ? `第 ${i + 1} 只小猫咪，已经找到` : `第 ${i + 1} 只绒线球，点一下找小猫咪`}
              onClick={() => reveal(i)}
            >
              <YarnBall />
            </button>
            <span className="ss-small-play-kitten" data-found={found ? 'true' : 'false'} aria-hidden>
              <Kitten />
            </span>
            {burst && burst.index === i && (
              <span className="ss-small-play-burst" aria-hidden>
                <SparkleBurst playKey={burst.id} count={12} tone="white" />
              </span>
            )}
          </div>
        )
      })}

      {done && (
        <span className="ss-small-play-celebrate" aria-live="polite">
          <span className="ss-small-play-celebrate-text">都找到啦！</span>
          <span className="ss-small-play-confetti" aria-hidden>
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
