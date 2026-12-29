import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { ClosedUmbrella } from '../art/ClosedUmbrella'
import { Umbrella } from '../art/Umbrella'

/** 三把收拢的小伞站在草地上：中间一把最高、优先高亮 */
const UMBRELLAS = [
  { left: '27%', top: '62%', delay: 0 },
  { left: '50%', top: '55%', delay: -1.1 },
  { left: '73%', top: '62%', delay: -2.2 },
] as const

interface BurstFx {
  id: number
  x: number
  y: number
}

/**
 * 玩（伞字包）：撑开小伞。
 * 点一下收拢的小伞，伞面就“啪”地撑开；三把都撑开，草地上飘起彩色碎花，小狐狸开心喝彩。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const fxTimer = useRef<number | null>(null)

  const umbrellas = UMBRELLAS.slice(0, goal)
  const nextIndex = umbrellas.findIndex((_, i) => !collected.includes(i))

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const openUmbrella = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || done) return
    const rect = event.currentTarget.getBoundingClientRect()
    const fx: BurstFx = {
      id: Date.now() + index,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height * 0.3,
    }
    sfx.unlock()
    sfx.play('pop')
    setBurst(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setBurst(null), 760)
  }

  return (
    <div className="ss-umbrella-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-umbrella-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-umbrella-play-speaker"
          aria-label="再听一遍撑开小伞提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-umbrella-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-umbrella-play-counter-icon">
          <Umbrella detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-umbrella-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      {umbrellas.map((umbrella, i) => {
        const isOpen = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-umbrella-play-target"
            data-open={isOpen ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: umbrella.left, top: umbrella.top, '--fold-delay': `${umbrella.delay}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 把收拢的小伞，点一下把它撑开`}
            onClick={(e) => openUmbrella(i, e)}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !done && !isOpen) {
                e.preventDefault()
                const rect = e.currentTarget.getBoundingClientRect()
                openUmbrella(i, {
                  currentTarget: e.currentTarget,
                  clientX: rect.left + rect.width / 2,
                  clientY: rect.top + rect.height / 2,
                } as MouseEvent<HTMLButtonElement>)
              }
            }}
          >
            {nextIndex === i && !isOpen && <span className="ss-umbrella-play-target-ring" aria-hidden />}
            <span className="ss-umbrella-play-target-art" aria-hidden>
              {isOpen ? <Umbrella /> : <ClosedUmbrella />}
            </span>
          </button>
        )
      })}

      {burst && (
        <span className="ss-umbrella-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-umbrella-play-celebrate" aria-live="polite">
          <span className="ss-umbrella-play-celebrate-text">小伞都撑开啦！记住「伞」</span>
          <span className="ss-umbrella-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox ss-umbrella-play-fox" />
    </div>
  )
}
