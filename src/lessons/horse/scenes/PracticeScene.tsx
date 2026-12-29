import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { Horse } from '../art/Horse'

/**
 * 练（马字包）：三道马主题的题巩固「马」字——
 * 听马蹄哒哒声找字 → 看草地上的小马找字 → 看三笔部件拼字形找字。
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
      window.setTimeout(() => sfx.play('tap'), 180)
      if (replayTimer.current) window.clearTimeout(replayTimer.current)
      replayTimer.current = window.setTimeout(() => narrator.say(task.speech), 620)
      return
    }
    narrator.say(task.speech)
  }

  return (
    <div className="ss-horse-scene ss-horse-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-horse-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-horse-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Horse detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-horse-listen"
            aria-label="点一下，听马蹄哒哒声再找「马」字"
            onClick={replayTask}
          >
            <span className="ss-horse-listen-horse" aria-hidden>
              <Horse />
            </span>
            <span className="ss-horse-listen-hooves" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-horse-pic"
            aria-label="看图：草地上的小马，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-horse-pic-horse" aria-hidden>
              <Horse />
            </span>
            <span className="ss-horse-pic-sparkle" aria-hidden>
              <Horse detailed={false} />
            </span>
            <span className="ss-horse-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-horse-shape"
            aria-label="看字形：横折、竖折折钩、最后一横，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-horse-shape-parts" aria-hidden>
              <span className="ss-horse-shape-part">
                <b>横折</b>
                <i>第一笔</i>
              </span>
              <span className="ss-horse-shape-op">+</span>
              <span className="ss-horse-shape-part">
                <b>竖折折钩</b>
                <i>第二笔</i>
              </span>
              <span className="ss-horse-shape-op">+</span>
              <span className="ss-horse-shape-part" data-key="true">
                <b>横</b>
                <i>第三笔</i>
              </span>
              <span className="ss-horse-shape-op">=</span>
              <span className="ss-horse-shape-ask">?</span>
            </span>
            <span className="ss-horse-pic-tip" aria-hidden>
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
          className="ss-horse-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
