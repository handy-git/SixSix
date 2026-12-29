import { useId, type CSSProperties } from 'react'

interface YarnBallProps {
  className?: string
  style?: CSSProperties
}

/** 彩色绒线球：小猫咪就躲在它后面，点一下就滚开 */
export function YarnBall({ className, style }: YarnBallProps) {
  const uid = useId().replace(/:/g, '')
  const ball = `ss-small-yarn-ball-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden focusable="false">
      <defs>
        <radialGradient id={ball} cx="36%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ffc2d1" />
          <stop offset="55%" stopColor="#f77fa4" />
          <stop offset="100%" stopColor="#d85a86" />
        </radialGradient>
      </defs>
      {/* 散开的线头 */}
      <path
        d="M74 78 C 88 82, 92 92, 84 96 C 78 99, 72 94, 76 88"
        stroke="#d85a86"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="50" cy="50" r="34" fill={`url(#${ball})`} />
      {/* 缠绕的线纹 */}
      <g stroke="#c94f7c" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7">
        <path d="M22 42 C 40 32, 60 32, 78 42" />
        <path d="M20 54 C 38 46, 62 46, 80 54" />
        <path d="M26 66 C 42 58, 58 58, 74 66" />
        <path d="M40 22 C 34 40, 34 60, 42 78" />
        <path d="M58 20 C 52 38, 52 62, 60 80" />
      </g>
      <ellipse cx="38" cy="38" rx="10" ry="6" fill="#fff" opacity="0.45" />
    </svg>
  )
}
