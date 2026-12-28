import { Fragment } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { CheckGlyph, CrossGlyph, ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { Apple } from '../art/Apple'

/**
 * 练：三道题换着花样巩固同一个字——
 * 听音找字 → 看图找字 → 看字形找字（艹 + 平 = ？）。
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
  const word = learn.words[0]?.text ?? char
  const shape = learn.shape
  const completed = phase === 'done' ? totalRounds : round + (phase === 'correct' ? 1 : 0)

  const replayTask = (): void => {
    if (!task) return
    sfx.unlock()
    narrator.say(task.speech)
  }

  return (
    <>
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span key={i} className="ss-practice-slot" data-filled={i < completed ? 'true' : 'false'}>
              <Apple detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button type="button" className="ss-practice-listen" aria-label="点一下，再听一遍题目" onClick={replayTask}>
            <span className="ss-practice-listen-btn" aria-hidden>
              <ReplaySpeakerIcon size={42} />
            </span>
            <span className="ss-practice-listen-tip" aria-hidden>
              点我听一听
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-practice-pic"
            aria-label={`听一听${word}`}
            onClick={() => {
              sfx.unlock()
              narrator.say(word)
            }}
          >
            <Apple />
            <span className="ss-practice-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && shape && (
          <button
            type="button"
            className="ss-practice-shape"
            aria-label={`看字形：${shape.tip}，点一下听题目`}
            onClick={replayTask}
          >
            <span className="ss-practice-shape-parts" aria-hidden>
              {shape.parts.map((part, i) => (
                <Fragment key={`${part.text}-${i}`}>
                  {i > 0 && <span className="ss-practice-shape-op">+</span>}
                  <span className="ss-practice-part" data-radical={part.radical ? 'true' : 'false'}>
                    <b>{part.text}</b>
                    {part.name !== part.text && <i>{part.name}</i>}
                  </span>
                </Fragment>
              ))}
              <span className="ss-practice-shape-op">=</span>
              <span className="ss-practice-shape-ask">?</span>
            </span>
            <span className="ss-practice-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        <div className="ss-practice-options" role="group" aria-label={`第 ${round + 1} 题，${task?.line ?? '选择汉字'}`}>
          {options.map((charName, i) => {
            const isTarget = charName === char
            const state =
              phase === 'correct' && isTarget ? 'correct' : phase === 'asking' && wrongIndex === i ? 'wrong' : 'idle'
            return (
              <button
                key={`${round}-${i}-${charName}`}
                type="button"
                className="ss-option-btn"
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
    </>
  )
}