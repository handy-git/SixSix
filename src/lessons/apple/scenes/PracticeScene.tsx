import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { CheckGlyph } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { Apple } from '../art/Apple'

export function PracticeScene({ stage, lesson, driver }: StageSceneProps) {
  const practiceStage = asStage<PracticeState>(stage)
  const options = useStageValue(practiceStage, (s) => s.options)
  const round = useStageValue(practiceStage, (s) => s.round)
  const phase = useStageValue(practiceStage, (s) => s.phase)
  const wrongIndex = useStageValue(practiceStage, (s) => s.wrongIndex)
  const word = lesson.content.learn.words[0]?.text ?? lesson.content.char

  return (
    <>
      <div className="ss-wood-banner ss-practice-banner">
        <span>{lesson.content.practice.line}</span>
      </div>

      <div className="ss-card ss-practice-card">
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
        </button>
        <div className="ss-practice-options" role="group" aria-label={`第 ${round + 1} 题，选择汉字`}>
          {options.map((charName, i) => {
            const isTarget = charName === lesson.content.char
            const state = phase === 'correct' && isTarget ? 'correct' : wrongIndex === i ? 'wrong' : 'idle'
            return (
              <button
                key={`${round}-${i}-${charName}`}
                type="button"
                className="ss-option-btn"
                data-state={state}
                disabled={phase !== 'asking'}
                onClick={() => driver.dispatch({ type: 'choose', index: i })}
              >
                <span className="ss-option-char">{charName}</span>
                {state === 'correct' && <CheckGlyph size={44} className="ss-option-check" />}
              </button>
            )
          })}
        </div>
      </div>

      <Fox pose="happy" className="ss-lesson-fox ss-practice-fox" />
    </>
  )
}
