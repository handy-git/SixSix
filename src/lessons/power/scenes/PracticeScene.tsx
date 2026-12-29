import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { Radish } from '../art/Radish'

/**
 * 练（力字包）：三道力气主题的题换着花样巩固「力」字——
 * 听音找字 → 看拔萝卜找字 → 看字形（横折钩加一撇）找字。
 */
export function PracticeScene({ stage, lesson, driver }: StageSceneProps) {
  const practiceStage = asStage<PracticeState>(stage)
  const options = useStageValue(practiceStage, (s) => s.options)
  const round = useStageValue(practiceStage, (s) => s.round)
  const totalRounds = useStageValue(practiceStage, (s) => s.totalRounds)
  const phase = useStageValue(practiceStage, (s) => s.phase)
  const wrongIndex = useStageValue(practiceStage, (s) => s.wrongIndex)
  const { char, learn, practice } = lesson.content
  const task = practice.tasks[Math.min(round, practice.tasks.length - 1)] ?? practice.tasks[0]
  const shape = learn.shape
  const completed = phase === 'done' ? totalRounds : round + (phase === 'correct' ? 1 : 0)

  const replayTask = (): void => {
    if (!task) return
    sfx.unlock()
    narrator.say(task.speech)
  }

  return (
    <div className="ss-power-scene ss-power-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-power-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-power-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Radish detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-power-listen"
            aria-label="点一下，听题目找「力」字"
            onClick={replayTask}
          >
            <span className="ss-power-listen-radish" aria-hidden>
              <Radish />
            </span>
            <span className="ss-power-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-power-pic"
            aria-label="看图：拔萝卜要用大力气，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-power-pic-art" aria-hidden>
              <Radish />
            </span>
            <span className="ss-power-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-power-shape"
            aria-label={`看字形：${shape?.tip ?? '横折钩加一撇'}，点一下听题目`}
            onClick={replayTask}
          >
            <span className="ss-power-shape-parts" aria-hidden>
              <span className="ss-power-shape-strokes">
                <svg viewBox="0 0 64 64" className="ss-power-shape-svg">
                  <path
                    d="M10 14 L 50 14 L 50 44 Q 50 52 42 52"
                    fill="none"
                    stroke="#ef5a4c"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M40 12 Q 34 34 22 54"
                    fill="none"
                    stroke="#ef5a4c"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="ss-power-shape-ask">?</span>
            </span>
            <span className="ss-power-pic-tip" aria-hidden>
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
          className="ss-power-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
