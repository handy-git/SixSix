import { CheckGlyph } from '@/art/icons'
import { LESSON_STEPS, type LessonStep } from '@/content/types'

/** 步骤单字：玩 / 认 / 练 / 写 / 说 */
export const STEP_LABELS: Record<LessonStep, string> = {
  play: '玩',
  learn: '认',
  practice: '练',
  write: '写',
  speak: '说',
}

type StepState = 'done' | 'current' | 'todo'

interface StepProgressProps {
  /** 当前在第几步（0–4）；全部完成（结算页）传 LESSON_STEPS.length */
  current: number
  /** 左侧有暂停键时给它让位 */
  afterPause?: boolean
  /** 管理员跳关开启时传入：点第 index 个小圆牌直接跳到那一步 */
  onJump?: (index: number) => void
}

/**
 * 左上角聚合的步骤条：玩 认 练 写 说 五个小圆牌排成一行，进行到哪步就亮哪步。
 * 不写「第几步」也不出现「五步」字样；只做展示，不拦截点击。
 */
export function StepProgress({ current, afterPause = false, onJump }: StepProgressProps) {
  return (
    <nav
      className="ss-step-progress"
      data-after-pause={afterPause ? 'true' : 'false'}
      data-jump={onJump ? 'true' : 'false'}
      aria-label="学习步骤：玩、认、练、写、说"
    >
      <ol>
        {LESSON_STEPS.map((step, index) => {
          const state: StepState = index < current ? 'done' : index === current ? 'current' : 'todo'
          const label = STEP_LABELS[step]
          return (
            <li
              key={`${index}-${state}`}
              data-step={step}
              data-state={state}
              aria-current={state === 'current' ? 'step' : undefined}
            >
              {onJump ? (
                <button
                  type="button"
                  className="ss-step-token ss-step-jump"
                  aria-label={`跳到「${label}」${state === 'current' ? '（当前）' : ''}`}
                  onClick={() => onJump(index)}
                >
                  {label}
                </button>
              ) : (
                <span className="ss-step-token" aria-hidden>
                  {label}
                </span>
              )}
              {state === 'done' && (
                <span className="ss-step-check" aria-hidden>
                  <CheckGlyph size={14} />
                </span>
              )}
              {!onJump && (
                <span className="ss-sr-only">
                  {label}
                  {state === 'current' ? '，当前' : state === 'done' ? '，已完成' : ''}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
