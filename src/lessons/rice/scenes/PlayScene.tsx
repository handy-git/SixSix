import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Chick } from '../art/Chick'
import { RiceGrain } from '../art/RiceGrain'

/** 三粒米散在泥土地上：都在计数器下方安全区，不挡左下角的小鸡 */
const GRAINS = [
  { left: '45%', top: '58%' },
  { left: '61%', top: '72%' },
  { left: '76%', top: '57%' },
] as const

interface BurstFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：小鸡啄米。
 * 点地上的米粒，小鸡低头啄一口，米粒被啄走；啄满三粒，小鸡开心地守着空地。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const [pecking, setPecking] = useState(false)
  const fxTimer = useRef<number | null>(null)

  const grains = GRAINS.slice(0, goal)
  const nextIndex = grains.findIndex((_, i) => !collected.includes(i))

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const peck = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (done || collected.includes(index)) return
    sfx.unlock()
    sfx.play('pop')
    const rect = event.currentTarget.getBoundingClientRect()
    setBurst({ id: Date.now() + index, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    setPecking(true)
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => {
      setPecking(false)
      setBurst(null)
    }, 760)
  }

  return (
    <div className="ss-rice-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍喂小鸡啄米提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-rice-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <RiceGrain detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-rice-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <div className="ss-rice-play-chick" data-pecking={pecking ? 'true' : 'false'}>
        <Chick pose={done ? 'happy' : 'look'} />
      </div>

      {grains.map((grain, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-rice-play-grain"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: grain.left, top: grain.top, '--grain-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 粒米，点给小鸡啄`}
            onClick={(e) => peck(i, e)}
          >
            {nextIndex === i && <span className="ss-rice-play-grain-ring" aria-hidden />}
            <RiceGrain />
          </button>
        )
      })}

      {burst && (
        <span className="ss-rice-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {done && (
        <span className="ss-rice-play-celebrate" aria-live="polite">
          <span className="ss-rice-play-celebrate-text">米粒啄光啦！记住「米」</span>
          <span className="ss-rice-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
