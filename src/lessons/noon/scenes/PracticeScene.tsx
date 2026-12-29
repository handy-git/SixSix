import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { Clock } from '../art/Clock'

/**
 * 练（午字包）：三道中午主题的题换着花样巩固「午」字——
 * 听音找字 → 看十二点挂钟找字 → 看撇下两横一竖的字形找字。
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
    <div className="ss-noon-scene ss-noon-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-noon-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-noon-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Clock detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-noon-listen"
            aria-label="点一下，听题目找「午」字"
            onClick={replayTask}
          >
            <span className="ss-noon-listen-clock" aria-hidden>
              <Clock />
            </span>
            <span className="ss-noon-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-noon-pic"
            aria-label="看图：十二点的挂钟，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-noon-pic-art" aria-hidden>
              <Clock />
            </span>
            <span className="ss-noon-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-noon-shape"
            aria-label={`看字形：${shape?.tip ?? '上面一撇，两横一竖'}，点一下听题目`}
            onClick={replayTask}
          >
            <span className="ss-noon-shape-parts" aria-hidden>
              <span className="ss-noon-shape-glyph">
                <i className="ss-noon-shape-pie" />
                <i className="ss-noon-shape-bar ss-noon-shape-bar--top" />
                <i className="ss-noon-shape-bar ss-noon-shape-bar--mid" />
                <i className="ss-noon-shape-vert" />
              </span>
              <span className="ss-noon-shape-op">=</span>
              <span className="ss-noon-shape-ask">?</span>
            </span>
            <span className="ss-noon-pic-tip" aria-hidden>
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
          className="ss-noon-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
