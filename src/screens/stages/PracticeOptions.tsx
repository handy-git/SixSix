import { CheckGlyph, CrossGlyph } from '@/art/icons'
import type { PracticeState } from '@/engine'

interface PracticeOptionsProps {
  options: readonly string[]
  char: string
  round: number
  phase: PracticeState['phase']
  wrongIndex: number | null
  label: string | undefined
  className?: string
  onChoose: (index: number) => void
}

/** 练环节公共选项列表：字包只决定题目外观，选项和判定反馈统一在这里 */
export function PracticeOptions({
  options,
  char,
  round,
  phase,
  wrongIndex,
  label,
  className,
  onChoose,
}: PracticeOptionsProps) {
  return (
    <div
      className={`ss-practice-options${className ? ` ${className}` : ''}`}
      role="group"
      aria-label={`第 ${round + 1} 题，${label ?? '选择汉字'}`}
    >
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
            onClick={() => onChoose(i)}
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
  )
}
