import { CheckGlyph } from '@/art/icons'
import { LESSON_STEPS, type LessonStep } from '@/content/types'

export interface StepMeta {
  /** 步骤单字：玩 / 认 / 练 / 写 / 说 */
  label: string
  /** 这一步在做什么，给家长和孩子的一句话提示 */
  hint: string
}

/** 五步的固定名称与含义：玩→认→练→写→说 */
export const STEP_META: Record<LessonStep, StepMeta> = {
  play: { label: '玩', hint: '趣味引入' },
  learn: { label: '认', hint: '字形字义' },
  practice: { label: '练', hint: '巩固辨字' },
  write: { label: '写', hint: '笔顺结构' },
  speak: { label: '说', hint: '字词句子' },
}

type StepState = 'done' | 'current' | 'todo'

const STATE_TEXT: Record<StepState, string> = {
  done: '已完成',
  current: '进行中',
  todo: '还没学',
}

interface StepTrailProps {
  /** 当前在第几步（0–4）；五步都完成（结算页）传 LESSON_STEPS.length */
  current: number
  className?: string
}

/**
 * 右侧常驻的「五步小路」：玩 → 认 → 练 → 写 → 说。
 * 已走过的点亮成金色并盖章，当前一步放大发光，还没到的半透明等待。
 * 只做展示，不拦截点击。
 */
export function StepTrail({ current, className }: StepTrailProps) {
  return (
    <nav className={`ss-step-trail${className ? ` ${className}` : ''}`} aria-label="识字五步：玩、认、练、写、说">
      <span className="ss-step-trail-cap" aria-hidden>
        五步
      </span>
      <ol>
        {LESSON_STEPS.map((step, index) => {
          const state: StepState = index < current ? 'done' : index === current ? 'current' : 'todo'
          const meta = STEP_META[step]
          return (
            <li
              key={`${index}-${state}`}
              data-step={step}
              data-state={state}
              aria-current={state === 'current' ? 'step' : undefined}
            >
              <span className="ss-step-token" aria-hidden>
                {meta.label}
              </span>
              {state === 'done' && (
                <span className="ss-step-check" aria-hidden>
                  <CheckGlyph size={16} />
                </span>
              )}
              <span className="ss-sr-only">
                第 {index + 1} 步：{meta.label}（{meta.hint}），{STATE_TEXT[state]}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

interface StepPlaqueProps {
  step: LessonStep
  /** 第几步，从 0 开始 */
  index: number
}

/** 左上角紧挨暂停键的当前步骤牌：「第 2 步 · 认 · 字形字义」 */
export function StepPlaque({ step, index }: StepPlaqueProps) {
  const meta = STEP_META[step]
  return (
    <div
      className="ss-step-plaque"
      data-step={step}
      role="img"
      aria-label={`现在第 ${index + 1} 步：${meta.label}，${meta.hint}`}
    >
      <span className="ss-step-plaque-num" aria-hidden>
        第 {index + 1} 步
      </span>
      <span className="ss-step-plaque-label" aria-hidden>
        {meta.label}
      </span>
      <span className="ss-step-plaque-hint" aria-hidden>
        {meta.hint}
      </span>
    </div>
  )
}