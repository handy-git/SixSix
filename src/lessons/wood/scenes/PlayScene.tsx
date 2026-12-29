import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { LeafBud } from '../art/LeafBud'
import { Tree } from '../art/Tree'

/** 三枚小芽围着小树苗：都在计数器下方安全区，互不遮挡 */
const BUDS = [
  { left: '31%', top: '56%' },
  { left: '73%', top: '52%' },
  { left: '57%', top: '72%' },
] as const

interface BurstFx {
  id: number
  index: number
}

/**
 * 玩：小树苗长叶子。
 * 点一点树苗周围的小芽，嫩芽就展开成叶、树苗往上长一截；三枚小芽都点开，小树长成大树，亭亭玉立。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const burstTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)
  const buds = BUDS.slice(0, goal)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const tapBud = (index: number): void => {
    if (done || collected.includes(index)) return
    sfx.unlock()
    sfx.play('pop')
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    setBurst({ id: Date.now() + index, index })
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    burstTimer.current = window.setTimeout(() => setBurst(null), 700)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-wood-play" data-complete={done ? 'true' : 'false'} ref={sceneRef}>
      <div className="ss-wood-banner ss-play-banner ss-wood-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-wood-play-speaker"
          aria-label="再听一遍小树苗长大提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-wood-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-wood-play-counter-icon">
          <Tree detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-wood-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {/* 小树苗：随点开的小芽逐级长高长壮 */}
      <span className="ss-wood-play-tree" data-level={stepsDone} aria-hidden>
        <Tree />
      </span>

      {buds.map((bud, i) => {
        const lit = collected.includes(i)
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-wood-play-bud"
            data-bud={i}
            data-lit={lit ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!lit && !next)}
            style={{ left: bud.left, top: bud.top } as CSSProperties}
            aria-label={lit ? `第 ${i + 1} 枚小芽，已经展开` : `第 ${i + 1} 枚小芽，点一下展开`}
            onClick={() => tapBud(i)}
          >
            <LeafBud />
          </button>
        )
      })}

      {burst && buds[burst.index] && (
        <span
          key={burst.id}
          className="ss-wood-play-burst"
          style={{ left: buds[burst.index]!.left, top: buds[burst.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={burst.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-wood-play-celebrate" aria-live="polite">
          <span className="ss-wood-play-celebrate-text">大树长出来啦！</span>
          <span className="ss-wood-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
