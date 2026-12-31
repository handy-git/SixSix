import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { DeBag } from '../art/DeBag'
import { Bunny, Carrot, Cat, Chick, Fish, Worm } from '../art/PlayPals'

interface PalPair {
  Animal: typeof Bunny
  Item: typeof Carrot
  animalPos: { left: string; top: string }
  itemPos: { left: string; top: string }
}

/** 三对小动物与它们的东西：小兔—胡萝卜、小猫—小鱼、小鸡—小虫 */
const PAIRS: PalPair[] = [
  { Animal: Bunny, Item: Carrot, animalPos: { left: '24%', top: '45%' }, itemPos: { left: '30%', top: '72%' } },
  { Animal: Cat, Item: Fish, animalPos: { left: '52%', top: '41%' }, itemPos: { left: '54%', top: '79%' } },
  { Animal: Chick, Item: Worm, animalPos: { left: '78%', top: '47%' }, itemPos: { left: '80%', top: '70%' } },
]

interface PickFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
  Item: typeof Carrot
}

/**
 * 玩：帮小动物找东西。
 * 草地上的三件东西散在下方安全区，点一下就飞到对应的小动物身边并闪光；三件都送到位就庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<PickFx | null>(null)
  const [flying, setFlying] = useState<PickFx | null>(null)
  const fxTimer = useRef<number | null>(null)

  const pairs = PAIRS.slice(0, goal)
  const nextIndex = pairs.findIndex((_, i) => !collected.includes(i))

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const deliver = (index: number, event?: MouseEvent<HTMLButtonElement>): void => {
    if (done || collected.includes(index)) return
    const pair = pairs[index]
    if (!pair) return
    const itemEl = event?.currentTarget
    const animalEl = itemEl?.closest('.ss-de-play-pair')?.querySelector('.ss-de-play-animal')
    const x = itemEl?.getBoundingClientRect().left ?? 0
    const y = itemEl?.getBoundingClientRect().top ?? 0
    const animalRect = animalEl?.getBoundingClientRect()
    const fx: PickFx = {
      id: Date.now() + index,
      x: x + (itemEl?.getBoundingClientRect().width ?? 0) / 2,
      y: y + (itemEl?.getBoundingClientRect().height ?? 0) / 2,
      dx: animalRect ? animalRect.left + animalRect.width / 2 - x : 0,
      dy: animalRect ? animalRect.top + animalRect.height / 2 - y : 0,
      Item: pair.Item,
    }
    setBurst(fx)
    setFlying(fx)
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 760)
  }

  return (
    <div className="ss-de-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍找东西提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-de-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <DeBag detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-de-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      {pairs.map((pair, i) => {
        const isCollected = collected.includes(i)
        const Animal = pair.Animal
        const Item = pair.Item
        return (
          <div
            key={i}
            className="ss-de-play-pair"
            style={{ '--pair-i': i } as CSSProperties}
            aria-hidden={false}
          >
            <span
              className="ss-de-play-animal"
              style={{ left: pair.animalPos.left, top: pair.animalPos.top } as CSSProperties}
            >
              <Animal />
            </span>
            {!isCollected && (
              <button
                type="button"
                className="ss-de-play-item"
                data-next={nextIndex === i ? 'true' : 'false'}
                style={{ left: pair.itemPos.left, top: pair.itemPos.top, '--float-delay': `${i * -0.8}s` } as CSSProperties}
                aria-label={`第 ${i + 1} 件东西，送到小动物身边`}
                onClick={(e) => deliver(i, e)}
                onKeyDown={(e) => {
                  if ((e.key === 'Enter' || e.key === ' ') && !done) {
                    e.preventDefault()
                    sfx.unlock()
                    deliver(i)
                  }
                }}
              >
                {nextIndex === i && <span className="ss-de-play-item-ring" aria-hidden />}
                <Item />
              </button>
            )}
          </div>
        )
      })}

      {burst && (
        <span className="ss-de-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {flying && (
        <span
          className="ss-de-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          <flying.Item />
        </span>
      )}

      {done && (
        <span className="ss-de-play-celebrate" aria-live="polite">
          <span className="ss-de-play-celebrate-text">都送到啦！记住「的」</span>
          <span className="ss-de-play-confetti" aria-hidden>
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
