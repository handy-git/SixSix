import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Bunny, Bird, Hedgehog } from '../art/Pal'
import { Hill } from '../art/Hill'
import { PlayBackdrop } from '../art/PlayBackdrop'
import { Sun } from '../art/Sun'

interface PalSpec {
  left: string
  Pal: ComponentType<{ className?: string; style?: CSSProperties }>
  label: string
}

/** 三只小动物躲在小土坡后面，位置错开，互不遮挡 */
const PALS: PalSpec[] = [
  { left: '26%', Pal: Bunny, label: '小兔子' },
  { left: '50%', Pal: Bird, label: '小黄鸟' },
  { left: '74%', Pal: Hedgehog, label: '小刺猬' },
]

interface BurstFx {
  id: number
  index: number
}

/**
 * 玩：叫小动物出门玩。
 * 点一点躲在土坡后的小动物，它就走出来站到草地上；三只都出来后，太阳也从山后面钻出来。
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

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const callOut = (index: number): void => {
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
    <div className="ss-out-play" data-complete={done ? 'true' : 'false'} ref={sceneRef}>
      <div className="ss-wood-banner ss-play-banner ss-out-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-out-play-speaker"
          aria-label="再听一遍叫小动物出门提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-out-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-out-play-counter-icon">
          <Sun detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-out-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <PlayBackdrop />

      <span className="ss-out-play-sun" data-stage={stepsDone} data-done={done ? 'true' : 'false'} aria-hidden>
        <Sun />
      </span>

      <Hill className="ss-out-play-hill" />

      {PALS.map((pal, i) => {
        const isOut = collected.includes(i)
        const PalArt = pal.Pal
        return (
          <button
            key={i}
            type="button"
            className="ss-out-play-pal"
            data-out={isOut ? 'true' : 'false'}
            style={{ left: pal.left, '--pal-delay': `${i * -0.6}s` } as CSSProperties}
            aria-label={isOut ? `${pal.label}已经出来啦` : `点一点，叫${pal.label}出来玩`}
            onClick={() => callOut(i)}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !done && !isOut) {
                e.preventDefault()
                callOut(i)
              }
            }}
          >
            <PalArt />
          </button>
        )
      })}

      {!done && stepsDone === 0 && (
        <span className="ss-out-play-hint" aria-hidden>
          <HandPointer size={54} />
        </span>
      )}

      {burst && (
        <span
          className="ss-out-play-burst"
          style={{ left: PALS[burst.index]!.left, top: '70%' }}
          aria-hidden
        >
          <SparkleBurst playKey={burst.id} count={12} tone="gold" />
        </span>
      )}

      {done && (
        <span className="ss-out-play-celebrate" aria-live="polite">
          <span className="ss-out-play-celebrate-text">太阳出来啦！</span>
          <span className="ss-out-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
