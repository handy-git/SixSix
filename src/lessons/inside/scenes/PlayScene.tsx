import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { ToyBall } from '../art/ToyBall'
import { ToyBook } from '../art/ToyBook'
import { ToyBear } from '../art/ToyBear'
import { ToyBox } from '../art/ToyBox'

/** 三样小东西散在盒子周围：左右下各一件，留出盒口 */
const TOYS = [
  { left: '27%', top: '58%', Art: ToyBall, label: '小皮球' },
  { left: '79%', top: '60%', Art: ToyBook, label: '小绘本' },
  { left: '50%', top: '80%', Art: ToyBear, label: '小熊玩偶' },
] as const

interface PickFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
}

/**
 * 玩：盒子里面有什么。
 * 点一点散落在外的小东西，它就跳进打开的盒子里面；每放一样听一遍「里」，
 * 三样都放进去后盒子收盖、撒花庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<PickFx | null>(null)
  const [flying, setFlying] = useState<PickFx | null>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const toys = TOYS.slice(0, goal)
  const nextIndex = toys.findIndex((_, i) => !collected.includes(i))
  const done = steps >= goal

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pick = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || steps >= goal) return
    const toyRect = event.currentTarget.getBoundingClientRect()
    const boxRect = boxRef.current?.getBoundingClientRect()
    const x = toyRect.left + toyRect.width / 2
    const y = toyRect.top + toyRect.height / 2
    const fx: PickFx = {
      id: Date.now() + index,
      x,
      y,
      dx: boxRect ? boxRect.left + boxRect.width / 2 - x : 0,
      dy: boxRect ? boxRect.top + boxRect.height * 0.35 - y : 0,
    }
    setBurst(fx)
    setFlying(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 760)
  }

  return (
    <div className="ss-inside-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍放东西进盒子的提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-inside-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <ToyBox detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-inside-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <div className="ss-inside-play-box" ref={boxRef} data-done={done ? 'true' : 'false'}>
        <ToyBox />
        {collected.map((i) => {
          const Toy = TOYS[i]?.Art
          return Toy ? <Toy key={i} className="ss-inside-play-box-toy" detailed={false} /> : null
        })}
      </div>

      {toys.map((toy, i) => {
        const isCollected = collected.includes(i)
        const Toy = toy.Art
        return (
          <button
            key={i}
            type="button"
            className="ss-inside-play-toy"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: toy.left, top: toy.top, '--toy-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 个${toy.label}，点一下放进盒子里`}
            onClick={(e) => pick(i, e)}
          >
            {nextIndex === i && <span className="ss-inside-play-toy-ring" aria-hidden />}
            <Toy />
          </button>
        )
      })}

      {burst && (
        <span className="ss-inside-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {flying && (
        <span
          className="ss-inside-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          {(() => {
            const FlyToy = TOYS[collected.length - 1]?.Art
            return FlyToy ? <FlyToy detailed={false} /> : null
          })()}
        </span>
      )}

      {done && (
        <span className="ss-inside-play-celebrate" aria-live="polite">
          <span className="ss-inside-play-celebrate-text">都放进盒子里啦！记住「里」</span>
          <span className="ss-inside-play-confetti" aria-hidden>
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
