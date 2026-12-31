import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import { ShapeHint } from '@/screens/stages/ShapeHint'
import type { StageSceneProps } from '@/lessons/types'
import { Rabbit } from '../art/Rabbit'

/**
 * 练（在字包）：三道“在哪里”主题的题换着花样巩固「在」字——
 * 听音找字 → 看草地上的小兔找字 → 看横撇头加土字旁找字。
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
    <div className="ss-zai-scene ss-zai-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-zai-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <button
              type="button"
              key={i}
              className="ss-practice-slot ss-zai-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
              data-current={i === round && phase !== 'done' ? 'true' : 'false'}
              aria-pressed={i === round}
              aria-label={`第 ${i + 1} 题${i === round && phase !== 'done' ? '，当前' : i < completed ? '，已完成' : ''}`}
              onClick={() => {
                sfx.unlock()
                driver.dispatch({ type: 'practiceSelect', round: i })
              }}
            >
              <Rabbit detailed={false} />
            </button>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-zai-listen"
            aria-label="点一下，听题目找「在」字"
            onClick={replayTask}
          >
            <span className="ss-zai-listen-animal" aria-hidden>
              <Rabbit />
            </span>
            <span className="ss-zai-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-zai-pic"
            aria-label="看图：小兔在草地上，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-zai-pic-art" aria-hidden>
              <Rabbit />
            </span>
            <span className="ss-zai-pic-grass" aria-hidden>
              <i />
              <i />
              <i />
            </span>
            <span className="ss-zai-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-zai-shape"
            aria-label={`看字形：${shape?.tip ?? '横撇头加土字旁'}，点一下听题目`}
            onClick={replayTask}
          >
            <ShapeHint lesson={lesson} />
            <span className="ss-zai-pic-tip" aria-hidden>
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
          className="ss-zai-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
