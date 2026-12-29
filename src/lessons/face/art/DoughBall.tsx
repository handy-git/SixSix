import { useId, type CSSProperties } from 'react'

interface DoughBallProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整面团 */
  detailed?: boolean
}

/** 白白软软的小面团：玩环节里摆上烤盘烤成面包的原料 */
export function DoughBall({ className, style, detailed = true }: DoughBallProps) {
  const uid = useId().replace(/:/g, '')
  const dough = `ss-face-dough-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden focusable="false">
      <defs>
        <radialGradient id={dough} cx="38%" cy="28%" r="86%">
          <stop offset="0%" stopColor="#fff7e8" />
          <stop offset="55%" stopColor="#f4e2bd" />
          <stop offset="100%" stopColor="#dcc291" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="50" cy="88" rx="28" ry="6" fill="#3a2410" opacity="0.18" />}
      <circle cx="50" cy="48" r="34" fill={`url(#${dough})`} stroke="#c9a86c" strokeWidth="3" />
      {/* 面团褶皱 */}
      <path d="M34 50 C 42 46, 58 46, 66 50" stroke="#c9a86c" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.55" />
      <path d="M38 62 C 45 59, 55 59, 62 62" stroke="#c9a86c" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.45" />
      {detailed && (
        <ellipse cx="38" cy="36" rx="9" ry="12" transform="rotate(20 38 36)" fill="#fff" opacity="0.55" />
      )}
    </svg>
  )
}
