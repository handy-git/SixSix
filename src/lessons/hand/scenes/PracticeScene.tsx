import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { Handprint } from '../art/Handprint'

/**
 * 练（手字包）：三道手主题的题换着花样巩固「手」字——
 * 听音找字 → 看一双小手找字 → 看字形（一撇两横竖钩）找字。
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
    <div className="ss-hand-scene ss-hand-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-hand-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-hand-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Handprint detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-hand-listen"
            aria-label="点一下，听题目找「手」字"
            onClick={replayTask}
          >
            <span className="ss-hand-listen-print" aria-hidden>
              <Handprint />
            </span>
            <span className="ss-hand-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-hand-pic"
            aria-label="看图：一双小手，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-hand-pic-pair" aria-hidden>
              <Handprint className="ss-hand-pic-left" />
              <Handprint className="ss-hand-pic-right" />
            </span>
            <span className="ss-hand-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-hand-shape"
            aria-label={`看字形：${shape?.tip ?? '一撇两横竖钩'}，点一下听题目`}
            onClick={replayTask}
          >
            <span className="ss-hand-shape-parts" aria-hidden>
              <span className="ss-hand-shape-part" data-key="true">
                <b>撇</b>
              </span>
              <span className="ss-hand-shape-op">+</span>
              <span className="ss-hand-shape-part">
                <b>两横</b>
              </span>
              <span className="ss-hand-shape-op">+</span>
              <span className="ss-hand-shape-part">
                <b>竖钩</b>
              </span>
              <span className="ss-hand-shape-op">=</span>
              <span className="ss-hand-shape-ask">?</span>
            </span>
            <span className="ss-hand-pic-tip" aria-hidden>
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
          className="ss-hand-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
