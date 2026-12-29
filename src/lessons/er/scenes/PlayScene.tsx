import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Child } from '../art/Child'
import { Flag } from '../art/Flag'

/** 三面小彩旗沿挂绳排开，对应底部三个小朋友 */
const FLAGS = [
  { left: '26%', top: '38%', tone: '#ff6b8a' },
  { left: '50%', top: '40%', tone: '#5cb8e8' },
  { left: '74%', top: '38%', tone: '#8fc95c' },
] as const

const CHILD_TONES = ['#ff8a5c', '#5cb8e8', '#8fc95c'] as const

interface BurstFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：儿童节派对。
 * 依次点开收拢的小彩旗，旗子展开飘起、小朋友开心地跳一跳；每点开一面跟着读一遍「儿」，三面都飘起后一起欢呼。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [opened, setOpened] = useState<number[]>([])
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const burstTimer = useRef<number | null>(null)

  const flags = FLAGS.slice(0, goal)
  const nextIndex = flags.findIndex((_, i) => !opened.includes(i))
  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const openFlag = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (done || opened.includes(index)) return
    const rect = event.currentTarget.getBoundingClientRect()
    const fx: BurstFx = {
      id: Date.now() + index,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    }
    setBurst(fx)
    setOpened((prev) => (prev.includes(index) ? prev : [...prev, index]))
    driver.dispatch({ type: 'playStep' })
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    burstTimer.current = window.setTimeout(() => setBurst(null), 620)
  }

  return (
    <div className="ss-er-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍彩旗提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-er-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-er-play-counter-icon">
          <Child detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-er-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {/* 挂绳 */}
      <svg className="ss-er-play-rope" viewBox="0 0 1280 220" aria-hidden focusable="false">
        <path d="M120 20 Q 640 150 1160 20" stroke="#8a552c" strokeWidth="6" fill="none" strokeLinecap="round" />
      </svg>

      {flags.map((flag, i) => {
        const isOpen = opened.includes(i)
        const next = i === nextIndex && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-er-play-flag"
            data-open={isOpen ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            style={{ left: flag.left, top: flag.top, '--flag-tone': flag.tone } as CSSProperties}
            aria-label={next ? `第 ${i + 1} 面小彩旗，点一下展开` : `第 ${i + 1} 面小彩旗`}
            onClick={(e) => openFlag(i, e)}
          >
            {next && <span className="ss-er-play-flag-ring" aria-hidden />}
            <Flag tone={flag.tone} open={isOpen} />
          </button>
        )
      })}

      {/* 底部小朋友：对应彩旗点开后开心地跳一跳 */}
      {flags.map((_, i) => (
        <span
          key={`child-${i}`}
          className="ss-er-play-child"
          data-cheer={opened.includes(i) ? 'true' : 'false'}
          style={{ left: FLAGS[i]!.left, top: '66%' } as CSSProperties}
          aria-hidden
        >
          <Child tone={CHILD_TONES[i]} mood={opened.includes(i) ? 'happy' : 'look'} />
        </span>
      ))}

      {burst && (
        <span className="ss-er-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-er-play-celebrate" aria-live="polite">
          <span className="ss-er-play-celebrate-text">彩旗飘起来啦！</span>
          <span className="ss-er-play-confetti" aria-hidden>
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
