import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import { ShapeHint } from '@/screens/stages/ShapeHint'
import type { StageSceneProps } from '@/lessons/types'
import { WhiteCloud } from '../art/WhiteCloud'

/**
 * 练（白字包）：三道白云主题的题换着花样巩固「白」字——
 * 听音找字 → 看天上的白云找字 → 看方框两横的字形找字。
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
    <div className="ss-white-scene ss-white-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-white-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <button
              type="button"
              key={i}
              className="ss-practice-slot ss-white-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
              data-current={i === round && phase !== 'done' ? 'true' : 'false'}
              aria-pressed={i === round}
              aria-label={`第 ${i + 1} 题${i === round && phase !== 'done' ? '，当前' : i < completed ? '，已完成' : ''}`}
              onClick={() => {
                sfx.unlock()
                driver.dispatch({ type: 'practiceSelect', round: i })
              }}
            >
              <WhiteCloud detailed={false} />
            </button>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-white-listen"
            aria-label="点一下，听题目找「白」字"
            onClick={replayTask}
          >
            <span className="ss-white-listen-cloud" aria-hidden>
              <WhiteCloud />
            </span>
            <span className="ss-white-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-white-pic"
            aria-label="看图：天上的白云，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-white-pic-art" aria-hidden>
              <WhiteCloud />
            </span>
            <span className="ss-white-pic-sun" aria-hidden>
              <i />
            </span>
            <span className="ss-white-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-white-shape"
            aria-label={`看字形：${shape?.tip ?? '方框里两横'}，点一下听题目`}
            onClick={replayTask}
          >
            <ShapeHint lesson={lesson} />
            <span className="ss-white-pic-tip" aria-hidden>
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
          className="ss-white-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
