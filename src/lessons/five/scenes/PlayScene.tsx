import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Butterfly } from '../art/Butterfly'

/** 花朵上的五个站位：从左到右歇好 */
const PERCHES = [
  { left: '28%', top: '50%' },
  { left: '39%', top: '48%' },
  { left: '50%', top: '50%' },
  { left: '61%', top: '48%' },
  { left: '72%', top: '50%' },
] as const

/** 草地上等着飞上去的五只小蝴蝶 */
const BUTTERFLIES = [
  { left: '30%', top: '68%' },
  { left: '40%', top: '76%' },
  { left: '50%', top: '70%' },
  { left: '60%', top: '76%' },
  { left: '70%', top: '68%' },
] as const

interface FlyFx {
  id: number
  index: number
  dx: number
  dy: number
}

interface BurstFx {
  id: number
  index: number
}

/**
 * 玩：五只小蝴蝶找花朵。
 * 点一点草地上的下一只小蝴蝶，它就扇着翅膀飞到花朵上歇好；五只都歇齐后一起欢快扇翅。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [fly, setFly] = useState<FlyFx | null>(null)
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const flyTimer = useRef<number | null>(null)
  const burstTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)
  const nextIndex = PERCHES.findIndex((_, i) => !collected.includes(i))

  useEffect(
    () => () => {
      if (flyTimer.current) window.clearTimeout(flyTimer.current)
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const sendButterfly = (index: number): void => {
    if (done || collected.includes(index)) return
    const perch = PERCHES[index]
    const butterfly = BUTTERFLIES[index]
    if (!perch || !butterfly) return
    const dx = Math.round((parseFloat(perch.left) - parseFloat(butterfly.left)) * 10)
    const dy = Math.round((parseFloat(perch.top) - parseFloat(butterfly.top)) * 10)
    setFly({ id: Date.now() + index, index, dx, dy })
    setBurst({ id: Date.now() + index, index })
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    driver.dispatch({ type: 'playStep' })
    if (flyTimer.current) window.clearTimeout(flyTimer.current)
    flyTimer.current = window.setTimeout(() => setFly(null), 760)
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    burstTimer.current = window.setTimeout(() => setBurst(null), 620)
  }

  return (
    <div className="ss-five-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-five-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-five-play-speaker"
          aria-label="再听一遍帮蝴蝶找花朵提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-five-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-five-play-counter-icon">
          <Butterfly detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-five-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {/* 花朵上的站位：空站位是虚线小圆圈，歇好后是一只小蝴蝶 */}
      {PERCHES.map((perch, i) => {
        const landed = collected.includes(i)
        return (
          <span
            key={i}
            className="ss-five-perch"
            style={{ left: perch.left, top: perch.top } as CSSProperties}
            data-landed={landed ? 'true' : 'false'}
            aria-hidden
          >
            {!landed && <span className="ss-five-perch-ring" />}
            {landed && <Butterfly className="ss-five-perch-bird" />}
          </span>
        )
      })}

      {/* 草地上等着的小蝴蝶 */}
      {BUTTERFLIES.map((butterfly, i) => {
        const left = collected.includes(i)
        const isNext = i === nextIndex && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-five-butterfly"
            data-collected={left ? 'true' : 'false'}
            data-next={isNext ? 'true' : 'false'}
            style={{ left: butterfly.left, top: butterfly.top, '--butterfly-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={left ? `第 ${i + 1} 只小蝴蝶，已经歇好` : `第 ${i + 1} 只小蝴蝶，点一下飞到花朵上`}
            disabled={done || left}
            onClick={() => sendButterfly(i)}
          >
            <Butterfly />
          </button>
        )
      })}

      {fly && (
        <span
          className="ss-five-fly"
          style={{ left: BUTTERFLIES[fly.index]!.left, top: BUTTERFLIES[fly.index]!.top, '--fly-dx': `${fly.dx}px`, '--fly-dy': `${fly.dy}px` } as CSSProperties}
          aria-hidden
        >
          <Butterfly detailed={false} />
        </span>
      )}

      {burst && PERCHES[burst.index] && (
        <span
          key={burst.id}
          className="ss-five-burst"
          style={{ left: PERCHES[burst.index]!.left, top: PERCHES[burst.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={burst.id} count={12} tone="white" />
        </span>
      )}

      {!done && stepsDone === 0 && nextIndex >= 0 && BUTTERFLIES[nextIndex] && (
        <span
          className="ss-five-play-hint"
          style={{ left: BUTTERFLIES[nextIndex]!.left, top: BUTTERFLIES[nextIndex]!.top } as CSSProperties}
          aria-hidden
        >
          <HandPointer size={54} />
        </span>
      )}

      {done && (
        <span className="ss-five-play-celebrate" aria-live="polite">
          <span className="ss-five-play-celebrate-text">五只蝴蝶歇好啦！</span>
          <span className="ss-five-play-confetti" aria-hidden>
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
