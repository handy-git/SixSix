import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { Door } from '../art/Door'

/**
 * 练（门字包）：三道门主题的题换着花样巩固「门」字——
 * 听敲门声找字 → 看小木门找字 → 看字形找字（点 + 竖 + 横折钩 = ？）。
 */
export function PracticeScene({ stage, lesson, driver }: StageSceneProps) {
  const practiceStage = asStage<PracticeState>(stage)
  const options = useStageValue(practiceStage, (s) => s.options)
  const round = useStageValue(practiceStage, (s) => s.round)
  const totalRounds = useStageValue(practiceStage, (s) => s.totalRounds)
  const phase = useStageValue(practiceStage, (s) => s.phase)
  const wrongIndex = useStageValue(practiceStage, (s) => s.wrongIndex)
  const { char, practice } = lesson.content
  const task = practice.tasks[Math.min(round, practice.tasks.length - 1)] ?? practice.tasks[0]
  const completed = phase === 'done' ? totalRounds : round + (phase === 'correct' ? 1 : 0)
  const replayTimer = useRef<number | null>(null)

  // 进入“听敲门声”这道题时先敲一下门，再读题目
  useEffect(() => {
    if (task?.kind !== 'listen') return
    sfx.unlock()
    sfx.play('tap')
  }, [round, task?.kind])

  useEffect(
    () => () => {
      if (replayTimer.current) window.clearTimeout(replayTimer.current)
    },
    [],
  )

  const replayTask = (): void => {
    if (!task) return
    sfx.unlock()
    if (task.kind === 'listen') {
      sfx.play('tap')
      if (replayTimer.current) window.clearTimeout(replayTimer.current)
      replayTimer.current = window.setTimeout(() => narrator.say(task.speech), 620)
      return
    }
    narrator.say(task.speech)
  }

  return (
    <div className="ss-door-scene ss-door-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-door-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-door-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Door detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-door-listen"
            aria-label="点一下，听敲门声再找「门」字"
            onClick={replayTask}
          >
            <span className="ss-door-listen-ring" aria-hidden>
              <Door detailed={false} />
            </span>
            <span className="ss-door-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-door-pic"
            aria-label="看图：小木门，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-door-pic-door" aria-hidden>
              <Door />
            </span>
            <span className="ss-door-pic-sparkle" aria-hidden>
              <Door detailed={false} />
            </span>
            <span className="ss-door-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-door-shape"
            aria-label="看字形：点、竖、横折钩，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-door-shape-parts" aria-hidden>
              <span className="ss-door-shape-part">
                <b>点</b>
                <i>上面一点</i>
              </span>
              <span className="ss-door-shape-op">+</span>
              <span className="ss-door-shape-part">
                <b>竖</b>
                <i>左边一竖</i>
              </span>
              <span className="ss-door-shape-op">+</span>
              <span className="ss-door-shape-part" data-key="true">
                <b>横折钩</b>
                <i>右边门框</i>
              </span>
              <span className="ss-door-shape-op">=</span>
              <span className="ss-door-shape-ask">?</span>
            </span>
            <span className="ss-door-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        <PracticeOptions
          options={options}
          char={char}
          round={round}
          phase={phase}
          wrongIndex={wrongIndex}
          label={task?.line}
          onChoose={(index) => driver.dispatch({ type: 'choose', index })}
          className="ss-door-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
