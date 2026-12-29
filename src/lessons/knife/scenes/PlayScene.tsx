import { useEffect, useRef, useState, type ComponentType, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Knife } from '../art/Knife'
import { AppleFruit, OrangeFruit, Watermelon, type FruitProps } from '../art/Fruits'

/** 菜板上的三颗水果：中间一颗最大、带优先高亮 */
const FRUITS: Array<{ left: string; top: string; big: boolean; Fruit: ComponentType<FruitProps> }> = [
  { left: '33%', top: '72%', big: false, Fruit: Watermelon },
  { left: '50%', top: '65%', big: true, Fruit: AppleFruit },
  { left: '66%', top: '73%', big: false, Fruit: OrangeFruit },
]

interface CutFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
}

/**
 * 玩：小厨师分水果。
 * 点一点菜板上的水果，安全的小小刀划过去，水果分成两半飞到右边盘子里；切满三颗就分好啦。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<CutFx | null>(null)
  const [flying, setFlying] = useState<(CutFx & { fruit: number }) | null>(null)
  const [swipe, setSwipe] = useState<number | null>(null)
  const plateRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)
  const swipeTimer = useRef<number | null>(null)

  const fruits = FRUITS.slice(0, goal)
  const nextIndex = fruits.findIndex((_, i) => !collected.includes(i))
  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
      if (swipeTimer.current) window.clearTimeout(swipeTimer.current)
    },
    [],
  )

  const cut = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || steps >= goal) return
    const fruitRect = event.currentTarget.getBoundingClientRect()
    const plateRect = plateRef.current?.getBoundingClientRect()
    const x = fruitRect.left + fruitRect.width / 2
    const y = fruitRect.top + fruitRect.height / 2
    const fx: CutFx = {
      id: Date.now() + index,
      x,
      y,
      dx: plateRect ? plateRect.left + plateRect.width / 2 - x : 0,
      dy: plateRect ? plateRect.top + plateRect.height / 2 - y : 0,
    }
    sfx.unlock()
    sfx.play('pop')
    setBurst(fx)
    setFlying({ ...fx, fruit: index })
    setSwipe(index)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 760)
    if (swipeTimer.current) window.clearTimeout(swipeTimer.current)
    swipeTimer.current = window.setTimeout(() => setSwipe(null), 520)
  }

  return (
    <div className="ss-knife-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍切水果提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-knife-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <Knife detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-knife-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {fruits.map((fruit, i) => {
        const isCollected = collected.includes(i)
        const Fruit = fruit.Fruit
        return (
          <button
            key={i}
            type="button"
            className="ss-knife-play-fruit"
            data-big={fruit.big ? 'true' : 'false'}
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: fruit.left, top: fruit.top, '--fruit-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 颗水果，点一下用小小刀切开`}
            onClick={(e) => cut(i, e)}
          >
            {nextIndex === i && <span className="ss-knife-play-fruit-ring" aria-hidden />}
            <Fruit />
          </button>
        )
      })}

      {swipe !== null && (
        <span className="ss-knife-play-swipe" aria-hidden>
          <Knife />
        </span>
      )}

      <div className="ss-knife-play-plate" ref={plateRef} aria-hidden>
        <svg viewBox="0 0 150 90" className="ss-knife-play-plate-svg">
          <ellipse cx="75" cy="48" rx="62" ry="26" fill="#f6e7c8" stroke="#c9a36a" strokeWidth="5" />
          <ellipse cx="75" cy="44" rx="42" ry="16" fill="#fff6e2" />
        </svg>
        {stepsDone > 0 && (
          <span className="ss-knife-play-plate-pieces">
            {Array.from({ length: stepsDone }, (_, i) => (
              <i key={i} className="ss-knife-play-plate-piece" />
            ))}
          </span>
        )}
      </div>

      {burst && (
        <span className="ss-knife-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {flying && (
        <span
          className="ss-knife-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          {(() => {
            const FlyFruit = fruits[flying.fruit]?.Fruit ?? Watermelon
            return <FlyFruit detailed={false} />
          })()}
        </span>
      )}

      {done && (
        <span className="ss-knife-play-celebrate" aria-live="polite">
          <span className="ss-knife-play-celebrate-text">切好啦！记住「刀」</span>
          <span className="ss-knife-play-confetti" aria-hidden>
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
