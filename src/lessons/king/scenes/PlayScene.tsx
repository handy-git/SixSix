import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Jewel } from '../art/Jewel'
import { TigerKing } from '../art/TigerKing'

/** 三颗宝石散在草坪上：颜色与王冠空位一一对应 */
const JEWELS = [
  { left: '24%', top: '66%', color: 'red' as const },
  { left: '39%', top: '78%', color: 'blue' as const },
  { left: '51%', top: '64%', color: 'green' as const },
]

/** 王冠上三个空位相对老虎立绘的位置（横/竖比例） */
const SLOTS = [
  { x: 0.4, y: 0.17 },
  { x: 0.5, y: 0.13 },
  { x: 0.6, y: 0.17 },
] as const

interface FlyFx {
  id: number
  index: number
  x: number
  y: number
  dx: number
  dy: number
}

/**
 * 玩：给老虎大王镶王冠宝石。
 * 点一点地上散落的宝石，宝石就飞到王冠上镶好；每镶一颗读一遍「王」，三颗镶齐大王就笑啦。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<FlyFx | null>(null)
  const [flying, setFlying] = useState<FlyFx | null>(null)
  const tigerRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const jewels = JEWELS.slice(0, goal)
  const nextIndex = jewels.findIndex((_, i) => !collected.includes(i))
  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pick = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || done) return
    const jewelRect = event.currentTarget.getBoundingClientRect()
    const tiger = tigerRef.current?.getBoundingClientRect()
    const x = jewelRect.left + jewelRect.width / 2
    const y = jewelRect.top + jewelRect.height / 2
    const slot = SLOTS[index] ?? SLOTS[1]!
    const targetX = tiger ? tiger.left + tiger.width * slot.x : 0
    const targetY = tiger ? tiger.top + tiger.height * slot.y : 0
    const fx: FlyFx = {
      id: Date.now() + index,
      index,
      x,
      y,
      dx: targetX - x,
      dy: targetY - y,
    }
    setBurst(fx)
    setFlying(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 760)
  }

  return (
    <div className="ss-king-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍镶王冠提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-king-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <TigerKing detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-king-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <div className="ss-king-play-tiger" ref={tigerRef} aria-hidden>
        <TigerKing pose={done ? 'happy' : 'look'} className="ss-king-play-tiger-art" />
        {collected.map((idx) => (
          <span
            key={`landed-${idx}`}
            className="ss-king-play-jewel-landed"
            style={
              {
                left: `${SLOTS[idx]!.x * 100}%`,
                top: `${SLOTS[idx]!.y * 100}%`,
                '--jewel-color': JEWELS[idx]!.color,
              } as CSSProperties
            }
          >
            <Jewel color={JEWELS[idx]!.color} />
          </span>
        ))}
      </div>

      {jewels.map((jewel, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-king-play-jewel"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: jewel.left, top: jewel.top, '--float-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 颗宝石，镶到王冠上`}
            onClick={(e) => pick(i, e)}
          >
            {nextIndex === i && <span className="ss-king-play-jewel-ring" aria-hidden />}
            <Jewel color={jewel.color} />
          </button>
        )
      })}

      {burst && (
        <span className="ss-king-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {flying && (
        <span
          className="ss-king-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          <Jewel color={JEWELS[flying.index]!.color} />
        </span>
      )}

      {done && (
        <span className="ss-king-play-celebrate" aria-live="polite">
          <span className="ss-king-play-celebrate-text">王冠戴好啦！记住「王」</span>
          <span className="ss-king-play-confetti" aria-hidden>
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
