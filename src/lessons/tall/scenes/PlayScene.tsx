import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Block } from '../art/Block'
import { TallBuilding } from '../art/TallBuilding'

/** 三块积木散在草地上：红、蓝、黄，依次堆到小房子屋顶 */
const BLOCKS = [
  { left: '30%', top: '72%', color: 'red' as const },
  { left: '45%', top: '82%', color: 'blue' as const },
  { left: '57%', top: '70%', color: 'yellow' as const },
]

/** 屋顶上三个积木空位相对小房子立绘的位置（横/竖比例） */
const SLOTS = [
  { x: 0.5, y: 0.14 },
  { x: 0.5, y: 0.03 },
  { x: 0.5, y: -0.08 },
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
 * 玩：把草地上的积木一块块堆到小房子上。
 * 点一点散落的积木，积木就飞到屋顶摞好；每堆一块读一遍「高」，三块摞齐房子就盖高啦。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<FlyFx | null>(null)
  const [flying, setFlying] = useState<FlyFx | null>(null)
  const houseRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const blocks = BLOCKS.slice(0, goal)
  const nextIndex = blocks.findIndex((_, i) => !collected.includes(i))
  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pick = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || done) return
    const blockRect = event.currentTarget.getBoundingClientRect()
    const house = houseRef.current?.getBoundingClientRect()
    const x = blockRect.left + blockRect.width / 2
    const y = blockRect.top + blockRect.height / 2
    const slot = SLOTS[index] ?? SLOTS[1]!
    const targetX = house ? house.left + house.width * slot.x : 0
    const targetY = house ? house.top + house.height * slot.y : 0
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
    <div className="ss-tall-scene ss-tall-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍堆积木提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-tall-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <TallBuilding detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-tall-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <div className="ss-tall-play-house" ref={houseRef} aria-hidden>
        <TallBuilding pose={done ? 'happy' : 'look'} className="ss-tall-play-house-art" />
        {collected.map((idx) => (
          <span
            key={`landed-${idx}`}
            className="ss-tall-play-block-landed"
            style={
              {
                left: `${SLOTS[idx]!.x * 100}%`,
                top: `${SLOTS[idx]!.y * 100}%`,
              } as CSSProperties
            }
          >
            <Block color={BLOCKS[idx]!.color} />
          </span>
        ))}
      </div>

      {blocks.map((block, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-tall-play-block"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: block.left, top: block.top, '--float-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 块积木，堆到房子上`}
            onClick={(e) => pick(i, e)}
          >
            {nextIndex === i && <span className="ss-tall-play-block-ring" aria-hidden />}
            <Block color={block.color} />
          </button>
        )
      })}

      {burst && (
        <span className="ss-tall-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {flying && (
        <span
          className="ss-tall-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          <Block color={BLOCKS[flying.index]!.color} />
        </span>
      )}

      {done && (
        <span className="ss-tall-play-celebrate" aria-live="polite">
          <span className="ss-tall-play-celebrate-text">大楼盖好高啦！记住「高」</span>
          <span className="ss-tall-play-confetti" aria-hidden>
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
