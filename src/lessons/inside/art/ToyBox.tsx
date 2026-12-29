import { useId, type CSSProperties } from 'react'

interface ToyBoxProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整盒子 */
  detailed?: boolean
}

/** 打开的小礼物盒：盖子斜靠在盒后，里面藏着给六六的小东西 */
export function ToyBox({ className, style, detailed = true }: ToyBoxProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-inside-box-body-${uid}`
  const lid = `ss-inside-box-lid-${uid}`
  const inner = `ss-inside-box-inner-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 150" aria-hidden focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffb44a" />
          <stop offset="55%" stopColor="#f2912c" />
          <stop offset="100%" stopColor="#d96f1f" />
        </linearGradient>
        <linearGradient id={lid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffc96e" />
          <stop offset="100%" stopColor="#ee9a38" />
        </linearGradient>
        <linearGradient id={inner} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7a4518" />
          <stop offset="100%" stopColor="#5a2f10" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="80" cy="138" rx="58" ry="9" fill="#3a2410" opacity="0.22" />}
      {/* 斜靠的盒盖 */}
      <g transform="rotate(-16 108 34)">
        <rect x="66" y="10" width="82" height="38" rx="9" fill={`url(#${lid})`} stroke="#b85f1a" strokeWidth="3" />
        <rect x="100" y="10" width="16" height="38" fill="#7ec850" />
        <path d="M108 10 C 102 2, 92 4, 92 11 C 92 17, 102 17, 108 10 C 114 17, 124 17, 124 11 C 124 4, 114 2, 108 10 Z" fill="#7ec850" />
      </g>
      {/* 盒口内侧 */}
      <path d="M30 66 L130 66 L124 92 L36 92 Z" fill={`url(#${inner})`} />
      {/* 盒身 */}
      <path d="M30 66 L130 66 L122 134 L38 134 Z" fill={`url(#${body})`} stroke="#b85f1a" strokeWidth="3" />
      <path d="M74 66 L86 66 L82 134 L70 134 Z" fill="#7ec850" />
      <path d="M30 66 L130 66 L128 76 L32 76 Z" fill="#ffd98a" opacity="0.55" />
      <path d="M42 82 C 52 90, 60 88, 66 82" stroke="#ffe6b8" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.5" />
    </svg>
  )
}
