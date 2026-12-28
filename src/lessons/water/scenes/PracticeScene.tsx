import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { CheckGlyph, CrossGlyph, HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { Bottle } from '../art/Bottle'
import { WaterDrop } from '../art/WaterDrop'

/**
 * 练（水字包）：三道水主题的题换着花样巩固「水」字——
 * 听滴水声找字 → 看瓶子里的水找字 → 看字形找字（水花 + 竖钩 = ？）。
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

  // 进入“听滴水声”这道题时先真的滴一声水，再读题目
  useEffect(() => {
    if (task?.kind !== 'listen') return
    sfx.unlock()
    sfx.play('drip')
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
      sfx.play('drip')
      if (replayTimer.current) window.clearTimeout(replayTimer.current)
      replayTimer.current = window.setTimeout(() => narrator.say(task.speech), 620)
      return
    }
    narrator.say(task.speech)
  }

  return (
    <div className="ss-water-scene ss-water-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-water-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-water-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <WaterDrop detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-water-listen"
            aria-label="点一下，听滴水声再找「水」字"
            onClick={replayTask}
          >
            <span className="ss-water-listen-drop" aria-hidden>
              <WaterDrop />
            </span>
            <span className="ss-water-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
            <HandPointer className="ss-practice-listen-tap ss-water-listen-tap" size={56} />
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-water-pic"
            aria-label="看图：瓶子里的水，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-water-pic-bottle" aria-hidden>
              <Bottle level={0.62} />
            </span>
            <span className="ss-water-pic-sparkle" aria-hidden>
              <WaterDrop detailed={false} />
            </span>
            <span className="ss-water-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-water-shape"
            aria-label="看字形：两边水花，中间竖钩，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-water-shape-parts" aria-hidden>
              <span className="ss-water-shape-part">
                <b>水花</b>
                <i>两边撇捺</i>
              </span>
              <span className="ss-water-shape-op">+</span>
              <span className="ss-water-shape-part" data-key="true">
                <b>竖钩</b>
                <i>立在中间</i>
              </span>
              <span className="ss-water-shape-op">=</span>
              <span className="ss-water-shape-ask">?</span>
            </span>
            <span className="ss-water-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        <div
          className="ss-practice-options ss-water-options"
          role="group"
          aria-label={`第 ${round + 1} 题，${task?.line ?? '选择汉字'}`}
        >
          {options.map((charName, i) => {
            const isTarget = charName === char
            const state =
              phase === 'correct' && isTarget ? 'correct' : phase === 'asking' && wrongIndex === i ? 'wrong' : 'idle'
            return (
              <button
                key={`${round}-${i}-${charName}`}
                type="button"
                className="ss-option-btn ss-water-option"
                data-state={state}
                disabled={phase !== 'asking'}
                aria-label={`选项：${charName}${state === 'correct' ? '，答对了' : state === 'wrong' ? '，选错了' : ''}`}
                onClick={() => driver.dispatch({ type: 'choose', index: i })}
              >
                <span className="ss-option-char">{charName}</span>
                {state === 'correct' && (
                  <span className="ss-option-stamp" data-kind="correct" aria-hidden>
                    <CheckGlyph size={34} />
                  </span>
                )}
                {state === 'wrong' && (
                  <span className="ss-option-stamp" data-kind="wrong" aria-hidden>
                    <CrossGlyph size={34} />
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}