import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import { ShapeHint } from '@/screens/stages/ShapeHint'
import type { StageSceneProps } from '@/lessons/types'
import { SwingSet } from '../art/SwingSet'

/**
 * 练（千字包）：三道秋千主题的题换着花样巩固「千」字——
 * 听音找字 → 看小秋千找字 → 看撇横竖找字。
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
    <div className="ss-thousand-scene ss-thousand-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-thousand-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <button
              type="button"
              key={i}
              className="ss-practice-slot ss-thousand-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
              data-current={i === round && phase !== 'done' ? 'true' : 'false'}
              aria-pressed={i === round}
              aria-label={`第 ${i + 1} 题${i === round && phase !== 'done' ? '，当前' : i < completed ? '，已完成' : ''}`}
              onClick={() => {
                sfx.unlock()
                driver.dispatch({ type: 'practiceSelect', round: i })
              }}
            >
              <SwingSet detailed={false} />
            </button>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-thousand-listen"
            aria-label="点一下，听题目找「千」字"
            onClick={replayTask}
          >
            <span className="ss-thousand-listen-art" aria-hidden>
              <SwingSet />
            </span>
            <span className="ss-thousand-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-thousand-pic"
            aria-label="看图：公园里的小秋千，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-thousand-pic-art" aria-hidden>
              <SwingSet />
            </span>
            <span className="ss-thousand-pic-flower" aria-hidden>
              <i />
              <i />
            </span>
            <span className="ss-thousand-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-thousand-shape"
            aria-label={`看字形：${shape?.tip ?? '一撇一横一竖'}，点一下听题目`}
            onClick={replayTask}
          >
            <ShapeHint lesson={lesson} />
            <span className="ss-thousand-pic-tip" aria-hidden>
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
          className="ss-thousand-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
