import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { CloudPuff } from '../art/CloudPuff'
import { Moon } from '../art/Moon'

/**
 * 练（月字包）：三道夜空月亮主题的题换着花样巩固「月」字——
 * 听字音找字 → 看夜空中的月亮找字 → 看字形找字（月亮框 + 两横 = ？）。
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
    narrator.say(task.speech)
  }

  return (
    <div className="ss-moon-scene ss-moon-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-moon-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-moon-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Moon detailed={false} face={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-moon-listen"
            aria-label="点一下，听字音再找「月」字"
            onClick={replayTask}
          >
            <span className="ss-moon-listen-moon" aria-hidden>
              <Moon />
            </span>
            <span className="ss-moon-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-moon-pic"
            aria-label="看图：夜空中的月亮，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-moon-pic-moon" aria-hidden>
              <Moon />
            </span>
            <span className="ss-moon-pic-cloud" aria-hidden>
              <CloudPuff />
            </span>
            <span className="ss-moon-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-moon-shape"
            aria-label="看字形：月亮框加两横，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-moon-shape-parts" aria-hidden>
              <span className="ss-moon-shape-part">
                <b>月亮框</b>
                <i>外面弯弯的</i>
              </span>
              <span className="ss-moon-shape-op">+</span>
              <span className="ss-moon-shape-part" data-key="true">
                <b>两横</b>
                <i>里面两横</i>
              </span>
              <span className="ss-moon-shape-op">=</span>
              <span className="ss-moon-shape-ask">?</span>
            </span>
            <span className="ss-moon-pic-tip" aria-hidden>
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
          className="ss-moon-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
