import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { Berry } from '../art/Berry'
import { Hippo } from '../art/Hippo'
import { MouthShape } from '../art/MouthShape'

/**
 * 练（口字包）：三道口主题的题换着花样巩固「口」字——
 * 听吃东西声找字 → 看河马大嘴巴找字 → 看字形找字（方框 + 封口横 = ？）。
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

  // 进入“听吃东西”这道题时先嚼一声，再读题目
  useEffect(() => {
    if (task?.kind !== 'listen') return
    sfx.unlock()
    sfx.play('pop')
  }, [round, task?.kind])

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
      sfx.play('pop')
      if (replayTimer.current) window.clearTimeout(replayTimer.current)
      replayTimer.current = window.setTimeout(() => narrator.say(task.speech), 620)
      return
    }
    narrator.say(task.speech)
  }

  return (
    <div className="ss-mouth-scene ss-mouth-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-mouth-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)} 题/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-mouth-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <MouthShape detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-mouth-listen"
            aria-label="点一下，听吃东西的声音再找「口」字"
            onClick={replayTask}
          >
            <span className="ss-mouth-listen-berry" aria-hidden>
              <Berry />
            </span>
            <span className="ss-mouth-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-mouth-pic"
            aria-label="看图：小河马张开大嘴巴，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-mouth-pic-hippo" aria-hidden>
              <Hippo pose="waiting" />
            </span>
            <span className="ss-mouth-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-mouth-shape"
            aria-label="看字形：方框加封口横，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-mouth-shape-parts" aria-hidden>
              <span className="ss-mouth-shape-part">
                <b>方框</b>
                <i>方方的框</i>
              </span>
              <span className="ss-mouth-shape-op">+</span>
              <span className="ss-mouth-shape-part" data-key="true">
                <b>一</b>
                <i>封口横</i>
              </span>
              <span className="ss-mouth-shape-op">=</span>
              <span className="ss-mouth-shape-ask">?</span>
            </span>
            <span className="ss-mouth-pic-tip" aria-hidden>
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
          className="ss-mouth-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
