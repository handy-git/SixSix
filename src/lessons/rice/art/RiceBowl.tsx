import { useId, type CSSProperties } from 'react'

interface RiceBowlProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整饭碗 */
  detailed?: boolean
}

/** 一碗白米饭：蓝瓷碗，盛满鼓鼓的米饭，顶上撒几粒米 */
export function RiceBowl({ className, style, detailed = true }: RiceBowlProps) {
  const uid = useId().replace(/:/g, '')
  const bowl = `ss-rice-bowl-${uid}`
  const rice = `ss-rice-mound-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 132" aria-hidden focusable="false">
      <defs>
        <linearGradient id={bowl} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7fb6e8" />
          <stop offset="55%" stopColor="#4f8fc9" />
          <stop offset="100%" stopColor="#2f6ba3" />
        </linearGradient>
        <radialGradient id={rice} cx="42%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#fffef9" />
          <stop offset="70%" stopColor="#fbf1da" />
          <stop offset="100%" stopColor="#ecd9ad" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="80" cy="120" rx="52" ry="8" fill="#5a2a12" opacity="0.18" />}
      {/* 米饭堆 */}
      <path
        d="M30 66 C 34 38, 56 22, 80 22 C 104 22, 126 38, 130 66 C 116 76, 44 76, 30 66 Z"
        fill={`url(#${rice})`}
        stroke="#e2cd97"
        strokeWidth="3"
      />
      {/* 饭粒点缀 */}
      <g fill="#fff" stroke="#e6d3a2" strokeWidth="1.4">
        <ellipse cx="60" cy="46" rx="6" ry="9" transform="rotate(-24 60 46)" />
        <ellipse cx="84" cy="38" rx="6" ry="9" transform="rotate(12 84 38)" />
        <ellipse cx="102" cy="52" rx="6" ry="9" transform="rotate(28 102 52)" />
      </g>
      {/* 碗身 */}
      <path d="M22 64 C 26 96, 48 118, 80 118 C 112 118, 134 96, 138 64 C 116 74, 44 74, 22 64 Z" fill={`url(#${bowl})`} />
      <path d="M22 64 C 44 74, 116 74, 138 64 L 136 72 C 114 82, 46 82, 24 72 Z" fill="#2f6ba3" opacity="0.55" />
      {/* 碗口 */}
      <ellipse cx="80" cy="64" rx="58" ry="10" fill="#dceefb" stroke="#2f6ba3" strokeWidth="3" />
      <ellipse cx="80" cy="64" rx="58" ry="10" fill="none" />
      {/* 碗沿高光 */}
      <path d="M42 88 C 52 100, 66 106, 80 106" stroke="#b9dcf2" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.8" />
      {/* 碗脚 */}
      <path d="M62 116 L 98 116 L 94 124 L 66 124 Z" fill="#2f6ba3" />
    </svg>
  )
}
