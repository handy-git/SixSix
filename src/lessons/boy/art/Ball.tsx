import { useId, type CSSProperties } from 'react'

interface BallProps {
  className?: string
  style?: CSSProperties
  /** 是否带落地阴影 */
  detailed?: boolean
}

/** 橙黄相间的小皮球：玩环节弹来弹去的道具 */
export function Ball({ className, style, detailed = true }: BallProps) {
  const uid = useId().replace(/:/g, '')
  const ball = `ss-boy-ball-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden focusable="false">
      <defs>
        <radialGradient id={ball} cx="36%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#ffd27a" />
          <stop offset="55%" stopColor="#f79a3a" />
          <stop offset="100%" stopColor="#e0761f" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="50" cy="90" rx="30" ry="6" fill="#3a2410" opacity="0.2" />}
      <circle cx="50" cy="48" r="38" fill={`url(#${ball})`} />
      <path d="M18 30 C 36 40, 64 40, 82 30" stroke="#fff3d6" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M18 66 C 36 56, 64 56, 82 66" stroke="#fff3d6" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M50 10 C 42 32, 42 64, 50 86" stroke="#fff3d6" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="38" cy="34" r="6" fill="#fff" opacity="0.35" />
    </svg>
  )
}
