import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Backpack } from '../art/Backpack'
import { Ball } from '../art/Ball'
import { Bottle } from '../art/Bottle'
import { Hat } from '../art/Hat'

/** 三样出门小物件散在背包周围：左、右、下各一件，留出包口 */
const ITEMS = [
  { left: '38%', top: '64%', Art: Hat, label: '遮阳小帽' },
  { left: '78%', top: '58%', Art: Bottle, label: '小水壶' },
  { left: '52%', top: '82%', Art: Ball, label: '小皮球' },
] as const

interface PickFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
}

/**
 * 玩：收拾小背包去公园。
 * 点一点散落在外的小物件，它就飞进小背包；每收一样听一遍「去」，
 * 三样都收好后背包准备好，撒花庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<PickFx | null>(null)
  const [flying, setFlying] = useState<PickFx | null>(null)
  const packRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const items = ITEMS.slice(0, goal)
  const nextIndex = items.findIndex((_, i) => !collected.includes(i))

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pick = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || done) return
    const itemRect = event.currentTarget.getBoundingClientRect()
    const packRect = packRef.current?.getBoundingClientRect()
    const x = itemRect.left + itemRect.width / 2
    const y = itemRect.top + itemRect.height / 2
    const fx: PickFx = {
      id: Date.now() + index,
      x,
      y,
      dx: packRect ? packRect.left + packRect.width / 2 - x : 0,
      dy: packRect ? packRect.top + packRect.height * 0.35 - y : 0,
    }
    setBurst(fx)
    setFlying(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 760)
  }

  return (
    <div className="ss-go-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍收拾背包的提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-go-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <Backpack detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-go-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <div className="ss-go-play-pack" ref={packRef} data-done={done ? 'true' : 'false'}>
        <Backpack />
        {collected.map((i) => {
          const Item = ITEMS[i]?.Art
          return Item ? <Item key={i} className="ss-go-play-pack-item" detailed={false} /> : null
        })}
      </div>

      {items.map((item, i) => {
        const isCollected = collected.includes(i)
        const Item = item.Art
        return (
          <button
            key={i}
            type="button"
            className="ss-go-play-item"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: item.left, top: item.top, '--item-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 个${item.label}，点一下收进背包`}
            onClick={(e) => pick(i, e)}
          >
            {nextIndex === i && <span className="ss-go-play-item-ring" aria-hidden />}
            <Item />
          </button>
        )
      })}

      {burst && (
        <span className="ss-go-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {flying && (
        <span
          className="ss-go-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          {(() => {
            const FlyItem = ITEMS[collected.length - 1]?.Art
            return FlyItem ? <FlyItem detailed={false} /> : null
          })()}
        </span>
      )}

      {done && (
        <span className="ss-go-play-celebrate" aria-live="polite">
          <span className="ss-go-play-celebrate-text">收好啦，去公园！记住「去」</span>
          <span className="ss-go-play-confetti" aria-hidden>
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
