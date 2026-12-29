import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { Melon } from '../art/Melon'

/**
 * 练（瓜字包）：三道西瓜主题的题换着花样巩固「瓜」字——
 * 听音找字 → 看圆滚滚的西瓜找字 → 看两片瓜叶的字形找字。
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
    <div className="ss-melon-scene ss-melon-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-melon-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-melon-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Melon detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-melon-listen"
            aria-label="点一下，听题目找「瓜」字"
            onClick={replayTask}
          >
            <span className="ss-melon-listen-melon" aria-hidden>
              <Melon />
            </span>
            <span className="ss-melon-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-melon-pic"
            aria-label="看图：圆滚滚的大西瓜，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-melon-pic-art" aria-hidden>
              <Melon />
            </span>
            <span className="ss-melon-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-melon-shape"
            aria-label={`看字形：${shape?.tip ?? '两片瓜叶圆滚滚'}，点一下听题目`}
            onClick={replayTask}
          >
            <span className="ss-melon-shape-parts" aria-hidden>
              <span className="ss-melon-shape-leaves">
                <i className="ss-melon-shape-leaf" />
                <i className="ss-melon-shape-leaf" />
              </span>
              <span className="ss-melon-shape-body">
                <i className="ss-melon-shape-stripes" />
              </span>
              <span className="ss-melon-shape-op">=</span>
              <span className="ss-melon-shape-ask">?</span>
            </span>
            <span className="ss-melon-pic-tip" aria-hidden>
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
          className="ss-melon-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
