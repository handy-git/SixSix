import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Bird } from '../art/Bird'
import { Worm } from '../art/Worm'

/** 三只小绿虫趴在树叶上：位置错开，避开顶部计数器与左下角狐狸 */
const WORMS = [
  { left: '28%', top: '58%' },
  { left: '46%', top: '64%' },
  { left: '74%', top: '58%' },
] as const

interface BurstFx {
  id: number
  index: number
}

/**
 * 玩：喂小鸟吃虫子。
 * 点一点树叶上的小绿虫，它就被枝头的小鸟啄走；每喂一条，小鸟就高兴地跳一跳；三条吃完，小鸟扇着翅膀唱歌。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const burstTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)
  const worms = WORMS.slice(0, goal)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const feed = (index: number): void => {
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
    <div className="ss-bird-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-bird-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-bird-play-speaker"
          aria-label="再听一遍喂小鸟提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-bird-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-bird-play-counter-icon">
          <Bird detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-bird-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {/* 枝头的小鸟：随喂掉的虫子逐级跳一跳，吃完后扇翅膀唱歌 */}
      <span className="ss-bird-play-bird" data-level={stepsDone} aria-hidden>
        <Bird />
      </span>

      {worms.map((worm, i) => {
        const fed = collected.includes(i)
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-bird-play-worm"
            data-worm={i}
            data-fed={fed ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!fed && !next)}
            style={{ left: worm.left, top: worm.top } as CSSProperties}
            aria-label={fed ? `第 ${i + 1} 条小虫子，已经被吃掉啦` : `第 ${i + 1} 条小虫子，点一下喂给小鸟`}
            onClick={() => feed(i)}
          >
            <Worm />
          </button>
        )
      })}

      {burst && worms[burst.index] && (
        <span
          key={burst.id}
          className="ss-bird-play-burst"
          style={{ left: worms[burst.index]!.left, top: worms[burst.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={burst.id} count={12} tone="gold" />
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />

      {done && (
        <span className="ss-bird-play-celebrate" aria-live="polite">
          <span className="ss-bird-play-celebrate-text">小鸟吃饱啦！</span>
          <span className="ss-bird-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
