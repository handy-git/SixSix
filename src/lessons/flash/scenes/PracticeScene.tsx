import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { Lightning } from '../art/Lightning'

/** 字形提示：门字框里一个小个人儿 */
function ShapeCue() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden className="ss-flash-shape-svg">
      <g fill="none" stroke="#eda43c" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 26 100 L 26 24 L 94 24 L 94 100" />
      </g>
      <g fill="none" stroke="#eda43c" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 60 44 L 46 78" />
        <path d="M 60 44 L 74 78" />
      </g>
    </svg>
  )
}

/**
 * 练（闪字包）：三道闪电主题的题换着花样巩固「闪」字——
 * 听音找字 → 看夜空中的闪电找字 → 看门里藏人的字形找字。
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
    <div className="ss-flash-scene ss-flash-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-flash-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-flash-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Lightning detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-flash-listen"
            aria-label="点一下，听题目找「闪」字"
            onClick={replayTask}
          >
            <span className="ss-flash-listen-bolt" aria-hidden>
              <Lightning />
            </span>
            <span className="ss-flash-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-flash-pic"
            aria-label="看图：夜空中的闪电，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-flash-pic-art" aria-hidden>
              <Lightning />
            </span>
            <span className="ss-flash-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-flash-shape"
            aria-label={`看字形：${shape?.tip ?? '门里躲着一个人'}，点一下听题目`}
            onClick={replayTask}
          >
            <span className="ss-flash-shape-parts" aria-hidden>
              <ShapeCue />
              <span className="ss-flash-shape-op">=</span>
              <span className="ss-flash-shape-ask">?</span>
            </span>
            <span className="ss-flash-pic-tip" aria-hidden>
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
          className="ss-flash-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
