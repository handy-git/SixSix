import { useId, type CSSProperties } from 'react'

interface ToyBallProps {
  className?: string
  style?: CSSProperties
  detailed?: boolean
}

/** 红黄色条纹小皮球：玩环节里放进盒子的小东西之一 */
export function ToyBall({ className, style, detailed = true }: ToyBallProps) {
  const uid = useId().replace(/:/g, '')
  const ball = `ss-inside-ball-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden focusable="false">
      <defs>
        <radialGradient id={ball} cx="36%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#ff8a70" />
          <stop offset="45%" stopColor="#f2493d" />
          <stop offset="100%" stopColor="#c2201f" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="50" cy="92" rx="30" ry="6" fill="#3a2410" opacity="0.2" />}
      <circle cx="50" cy="50" r="36" fill={`url(#${ball})`} />
      <path d="M20 38 C 36 30, 64 30, 80 38" stroke="#ffd95e" strokeWidth="9" fill="none" />
      <path d="M18 58 C 36 50, 64 50, 82 58" stroke="#ffd95e" strokeWidth="9" fill="none" />
      <path d="M50 14 C 44 36, 44 64, 50 86" stroke="#ffd95e" strokeWidth="7" fill="none" opacity="0.85" />
      <ellipse cx="36" cy="34" rx="10" ry="7" fill="#fff" opacity="0.55" />
    </svg>
  )
}
