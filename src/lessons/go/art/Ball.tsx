import { useId, type CSSProperties } from 'react'

interface BallProps {
  className?: string
  style?: CSSProperties
  /** 是否带投影 */
  detailed?: boolean
}

/** 出门玩的小皮球：黄绿相间条纹，圆润可爱 */
export function Ball({ className, style, detailed = true }: BallProps) {
  const uid = useId().replace(/:/g, '')
  const ball = `ss-go-ball-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden focusable="false">
      <defs>
        <radialGradient id={ball} cx="36%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#ffe27a" />
          <stop offset="45%" stopColor="#f2a52b" />
          <stop offset="100%" stopColor="#d96f1f" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="50" cy="92" rx="30" ry="6" fill="#3a2410" opacity="0.2" />}
      <circle cx="50" cy="50" r="36" fill={`url(#${ball})`} />
      <path d="M20 38 C 36 30, 64 30, 80 38" stroke="#7ec850" strokeWidth="9" fill="none" />
      <path d="M18 58 C 36 50, 64 50, 82 58" stroke="#7ec850" strokeWidth="9" fill="none" />
      <path d="M50 14 C 44 36, 44 64, 50 86" stroke="#7ec850" strokeWidth="7" fill="none" opacity="0.85" />
      <ellipse cx="36" cy="34" rx="10" ry="7" fill="#fff" opacity="0.55" />
    </svg>
  )
}
