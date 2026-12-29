import { useId, type CSSProperties } from 'react'

interface BallProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与落地阴影的完整皮球 */
  detailed?: boolean
}

/** 橙红色条纹小皮球：玩环节、认字卡、练环节题面共用 */
export function Ball({ className, style, detailed = true }: BallProps) {
  const uid = useId().replace(/:/g, '')
  const ball = `ss-hit-ball-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden focusable="false">
      <defs>
        <radialGradient id={ball} cx="36%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#ff9a6a" />
          <stop offset="45%" stopColor="#f2563d" />
          <stop offset="100%" stopColor="#c2261f" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="50" cy="92" rx="30" ry="6" fill="#3a2410" opacity="0.2" />}
      <circle cx="50" cy="50" r="36" fill={`url(#${ball})`} />
      <path d="M18 36 C 34 28, 66 28, 82 36" stroke="#ffe08a" strokeWidth="8" fill="none" />
      <path d="M17 58 C 34 50, 66 50, 83 58" stroke="#ffe08a" strokeWidth="8" fill="none" />
      <path d="M50 14 C 44 36, 44 64, 50 86" stroke="#ffe08a" strokeWidth="7" fill="none" opacity="0.85" />
      <ellipse cx="36" cy="34" rx="10" ry="7" fill="#fff" opacity="0.55" />
    </svg>
  )
}
