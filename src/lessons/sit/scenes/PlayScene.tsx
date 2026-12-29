import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Bench } from '../art/Bench'
import { SitBear } from '../art/SitBear'
import { SitChick } from '../art/SitChick'
import { SitRabbit } from '../art/SitRabbit'

/** 三只小动物散在长凳周围：左右各一只，凳下一只 */
const ANIMALS = [
  { Art: SitRabbit, label: '小白兔', spot: { left: '22%', top: '64%' }, slot: { left: '34%', top: '34%' } },
  { Art: SitBear, label: '小圆熊', spot: { left: '78%', top: '64%' }, slot: { left: '58%', top: '34%' } },
  { Art: SitChick, label: '小黄鸡', spot: { left: '50%', top: '85%' }, slot: { left: '46%', top: '32%' } },
] as const

interface PickFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
}

/**
 * 玩：把小动物请到长凳上坐好。
 * 点一点散在旁边的小动物，它就蹦到长凳上坐下；每请一只听一遍「坐」，
 * 三只都坐好后一起撒花庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<PickFx | null>(null)
  const [flying, setFlying] = useState<PickFx | null>(null)
  const benchRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const animals = ANIMALS.slice(0, goal)
  const nextIndex = animals.findIndex((_, i) => !collected.includes(i))
  const done = steps >= goal

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pick = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || steps >= goal) return
    const rect = event.currentTarget.getBoundingClientRect()
    const benchRect = benchRef.current?.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const fx: PickFx = {
      id: Date.now() + index,
      x,
      y,
      dx: benchRect ? benchRect.left + benchRect.width * 0.5 - x : 0,
      dy: benchRect ? benchRect.top + benchRect.height * 0.35 - y : 0,
    }
    setBurst(fx)
    setFlying(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 760)
  }

  return (
    <div className="ss-sit-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍请小动物坐下的提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-sit-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <SitRabbit detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-sit-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <div className="ss-sit-play-bench" ref={benchRef} data-done={done ? 'true' : 'false'}>
        <Bench />
        {collected.map((i) => {
          const animal = ANIMALS[i]
          const Animal = animal?.Art
          if (!Animal) return null
          return (
            <span
              key={i}
              className="ss-sit-play-bench-animal"
              style={{ left: animal.slot.left, top: animal.slot.top } as CSSProperties}
              aria-hidden
            >
              <Animal detailed={false} />
            </span>
          )
        })}
      </div>

      {animals.map((animal, i) => {
        const isCollected = collected.includes(i)
        const Animal = animal.Art
        return (
          <button
            key={i}
            type="button"
            className="ss-sit-play-animal"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: animal.spot.left, top: animal.spot.top, '--animal-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 个${animal.label}，点一下请到长凳上坐好`}
            onClick={(e) => pick(i, e)}
          >
            {nextIndex === i && <span className="ss-sit-play-animal-ring" aria-hidden />}
            <Animal />
          </button>
        )
      })}

      {burst && (
        <span className="ss-sit-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {flying && (
        <span
          className="ss-sit-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          {(() => {
            const FlyAnimal = ANIMALS[collected.length - 1]?.Art
            return FlyAnimal ? <FlyAnimal detailed={false} /> : null
          })()}
        </span>
      )}

      {done && (
        <span className="ss-sit-play-celebrate" aria-live="polite">
          <span className="ss-sit-play-celebrate-text">都坐下啦！记住「坐」</span>
          <span className="ss-sit-play-confetti" aria-hidden>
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
