import { useId, type CSSProperties } from 'react'

interface BugProps {
  className?: string
  style?: CSSProperties
}

/** 稻田里的小害虫：捉虫玩法里的点按目标 */
export function Bug({ className, style }: BugProps) {
  const uid = useId().replace(/:/g, '')
  const shell = `ss-field-bug-shell-${uid}`
  const head = `ss-field-bug-head-${uid}`

  return (
    <svg className={className} style={style} viewBox="0 0 100 90" aria-hidden focusable="false">
      <defs>
        <radialGradient id={shell} cx="38%" cy="28%" r="84%">
          <stop offset="0%" stopColor="#a8764a" />
          <stop offset="60%" stopColor="#7c4f2a" />
          <stop offset="100%" stopColor="#52331a" />
        </radialGradient>
        <linearGradient id={head} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6b4322" />
          <stop offset="100%" stopColor="#452a13" />
        </linearGradient>
      </defs>
      {/* 六条腿 */}
      <g stroke="#452a13" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M28 44 L 12 34 M28 56 L 10 58 M28 68 L 14 78" />
        <path d="M72 44 L 88 34 M72 56 L 90 58 M72 68 L 86 78" />
      </g>
      {/* 触角 */}
      <path d="M42 18 C 36 8, 30 6, 26 4 M58 18 C 64 8, 70 6, 74 4" stroke="#452a13" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      {/* 身体 */}
      <ellipse cx="50" cy="56" rx="27" ry="30" fill={`url(#${shell})`} />
      <path d="M50 28 V 84" stroke="#3d2410" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
      {/* 头 */}
      <circle cx="50" cy="22" r="15" fill={`url(#${head})`} />
      {/* 眼睛 */}
      <circle cx="44" cy="20" r="4" fill="#fff" />
      <circle cx="56" cy="20" r="4" fill="#fff" />
      <circle cx="45" cy="21" r="2" fill="#1c1006" />
      <circle cx="57" cy="21" r="2" fill="#1c1006" />
      {/* 高光 */}
      <ellipse cx="38" cy="44" rx="7" ry="11" transform="rotate(24 38 44)" fill="#c99a68" opacity="0.5" />
    </svg>
  )
}
