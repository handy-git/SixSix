import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Bird } from '../art/Bird'

/** 树枝上的三个站位：从左到右排好队 */
const PERCHES = [
  { left: '34%', top: '47%' },
  { left: '50%', top: '45.5%' },
  { left: '66%', top: '47%' },
] as const

/** 脚边等着飞上来的三只小鸟 */
const BIRDS = [
  { left: '36%', top: '70%' },
  { left: '46%', top: '78%' },
  { left: '56%', top: '70%' },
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
 * 玩：三只小鸟排队。
 * 点一点脚边的下一只小鸟，它就飞到树枝上的空站位排好；三只都站齐后一起欢快扑翅。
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

  const sendBird = (index: number): void => {
    if (done || collected.includes(index)) return
    const perch = PERCHES[index]
    const bird = BIRDS[index]
    if (!perch || !bird) return
    const dx = Math.round((parseFloat(perch.left) - parseFloat(bird.left)) * 10)
    const dy = Math.round((parseFloat(perch.top) - parseFloat(bird.top)) * 10)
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
    <div className="ss-three-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-three-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-three-play-speaker"
          aria-label="再听一遍帮小鸟排队提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-three-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-three-play-counter-icon">
          <Bird detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-three-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {/* 树枝上的站位：空站位是虚线小圆圈，站好后是一只小鸟 */}
      {PERCHES.map((perch, i) => {
        const landed = collected.includes(i)
        return (
          <span
            key={i}
            className="ss-three-perch"
            style={{ left: perch.left, top: perch.top } as CSSProperties}
            data-landed={landed ? 'true' : 'false'}
            aria-hidden
          >
            {!landed && <span className="ss-three-perch-ring" />}
            {landed && <Bird pose={done ? 'happy' : 'look'} className="ss-three-perch-bird" />}
          </span>
        )
      })}

      {/* 脚边等着的小鸟 */}
      {BIRDS.map((bird, i) => {
        const left = collected.includes(i)
        const isNext = i === nextIndex && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-three-bird"
            data-collected={left ? 'true' : 'false'}
            data-next={isNext ? 'true' : 'false'}
            style={{ left: bird.left, top: bird.top, '--bird-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={left ? `第 ${i + 1} 只小鸟，已经站好` : `第 ${i + 1} 只小鸟，点一下飞到树枝上`}
            disabled={done || left}
            onClick={() => sendBird(i)}
          >
            <Bird />
          </button>
        )
      })}

      {fly && (
        <span
          className="ss-three-fly"
          style={{ left: BIRDS[fly.index]!.left, top: BIRDS[fly.index]!.top, '--fly-dx': `${fly.dx}px`, '--fly-dy': `${fly.dy}px` } as CSSProperties}
          aria-hidden
        >
          <Bird detailed={false} />
        </span>
      )}

      {burst && PERCHES[burst.index] && (
        <span
          key={burst.id}
          className="ss-three-burst"
          style={{ left: PERCHES[burst.index]!.left, top: PERCHES[burst.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={burst.id} count={12} tone="white" />
        </span>
      )}

      {!done && stepsDone === 0 && nextIndex >= 0 && BIRDS[nextIndex] && (
        <span
          className="ss-three-play-hint"
          style={{ left: BIRDS[nextIndex]!.left, top: BIRDS[nextIndex]!.top } as CSSProperties}
          aria-hidden
        >
          <HandPointer size={54} />
        </span>
      )}

      {done && (
        <span className="ss-three-play-celebrate" aria-live="polite">
          <span className="ss-three-play-celebrate-text">三只小鸟排好队啦！</span>
          <span className="ss-three-play-confetti" aria-hidden>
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
