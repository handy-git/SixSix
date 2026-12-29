import { useId, type CSSProperties } from 'react'

interface LeafBudProps {
  className?: string
  style?: CSSProperties
}

/** 待展开的小芽：玩环节可点击目标，一枚收拢的嫩叶子 */
export function LeafBud({ className, style }: LeafBudProps) {
  const uid = useId().replace(/:/g, '')
  const blade = `ss-wood-bud-blade-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden focusable="false">
      <defs>
        <linearGradient id={blade} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a5e86f" />
          <stop offset="55%" stopColor="#6cbe44" />
          <stop offset="100%" stopColor="#43942c" />
        </linearGradient>
      </defs>
      {/* 嫩芽茎 */}
      <path d="M50 88 L 50 62" stroke="#5c9a3a" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* 叶片 */}
      <path
        d="M50 64 C 32 60, 24 42, 34 28 C 46 14, 68 22, 68 42 C 68 56, 58 62, 50 64 Z"
        fill={`url(#${blade})`}
      />
      <path d="M50 60 C 48 48, 46 38, 40 28" stroke="#e3f7cf" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
      <circle cx="58" cy="34" r="4" fill="#ffffff" opacity="0.5" />
    </svg>
  )
}
