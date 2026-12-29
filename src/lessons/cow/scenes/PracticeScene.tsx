import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { Cow } from '../art/Cow'

/**
 * 练（牛字包）：三道牧场主题的题换着花样巩固「牛」字——
 * 听牛叫找字 → 看草地上的小牛找字 → 看字形找字（撇 + 两横一竖 = ？）。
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

  // 进入“听牛叫”这道题时先弹一声提示音，再读题目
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
    <div className="ss-cow-scene ss-cow-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-cow-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-cow-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Cow detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-cow-listen"
            aria-label="点一下，听小牛哞哞叫，再找「牛」字"
            onClick={replayTask}
          >
            <span className="ss-cow-listen-cow" aria-hidden>
              <Cow />
            </span>
            <span className="ss-cow-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-cow-pic"
            aria-label="看图：草地上的小牛，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-cow-pic-cow" aria-hidden>
              <Cow />
            </span>
            <span className="ss-cow-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-cow-shape"
            aria-label="看字形：一撇在上，两横中间，一竖穿下来，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-cow-shape-parts" aria-hidden>
              <span className="ss-cow-shape-part">
                <b>丿</b>
                <i>小牛角</i>
              </span>
              <span className="ss-cow-shape-op">+</span>
              <span className="ss-cow-shape-part" data-key="true">
                <b>两横一竖</b>
                <i>牛身子</i>
              </span>
              <span className="ss-cow-shape-op">=</span>
              <span className="ss-cow-shape-ask">?</span>
            </span>
            <span className="ss-cow-pic-tip" aria-hidden>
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
          className="ss-cow-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
