import { useId, type CSSProperties } from 'react'

interface RabbitProps {
  className?: string
  style?: CSSProperties
  /** 浅色奶白 / 暖灰两只，比高矮时区分 */
  variant?: 'cream' | 'gray'
  /** 是否带投影高光的完整造型 */
  detailed?: boolean
}

/** 站着的圆耳朵小兔子：奶白或暖灰两色，带腮红和小尾巴 */
export function Rabbit({ className, style, variant = 'cream', detailed = true }: RabbitProps) {
  const uid = useId().replace(/:/g, '')
  const fur = `ss-compare-fur-${uid}`
  const belly = `ss-compare-belly-${uid}`
  const inner = `ss-compare-inner-${uid}`
  const isGray = variant === 'gray'
  return (
    <svg className={className} style={style} viewBox="0 0 120 170" aria-hidden focusable="false">
      <defs>
        <linearGradient id={fur} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isGray ? '#f2d9cf' : '#fff3ea'} />
          <stop offset="100%" stopColor={isGray ? '#d8b3a6' : '#ffd9c6'} />
        </linearGradient>
        <linearGradient id={belly} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffaf2" />
          <stop offset="100%" stopColor="#ffe9d8" />
        </linearGradient>
        <linearGradient id={inner} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffc2c9" />
          <stop offset="100%" stopColor="#f78fa1" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="162" rx="34" ry="6" fill="#5a2a12" opacity="0.16" />}
      {/* 小尾巴 */}
      <circle cx="98" cy="120" r="12" fill={isGray ? '#e8c6ba' : '#ffe7d8'} />
      {/* 耳朵 */}
      <g>
        <path d="M40 52 C 30 28, 32 12, 42 8 C 52 4, 58 22, 56 46 Z" fill={`url(#${fur})`} />
        <path d="M42 46 C 37 28, 39 16, 43 13 C 48 11, 51 24, 50 42 Z" fill={`url(#${inner})`} />
        <path d="M72 50 C 72 24, 78 10, 88 10 C 97 10, 96 32, 86 50 Z" fill={`url(#${fur})`} />
        <path d="M76 45 C 77 28, 81 16, 87 16 C 92 16, 91 32, 84 45 Z" fill={`url(#${inner})`} />
      </g>
      {/* 头 */}
      <path
        d="M60 44 C 84 44, 96 62, 96 82 C 96 102, 80 114, 60 114 C 40 114, 24 102, 24 82 C 24 62, 36 44, 60 44 Z"
        fill={`url(#${fur})`}
      />
      {/* 身体 */}
      <path
        d="M60 106 C 80 106, 92 122, 92 140 C 92 156, 78 162, 60 162 C 42 162, 28 156, 28 140 C 28 122, 40 106, 60 106 Z"
        fill={`url(#${fur})`}
      />
      <ellipse cx="60" cy="138" rx="20" ry="18" fill={`url(#${belly})`} />
      {/* 脚 */}
      <ellipse cx="42" cy="160" rx="13" ry="7" fill={isGray ? '#c99e90' : '#ffcdb8'} />
      <ellipse cx="78" cy="160" rx="13" ry="7" fill={isGray ? '#c99e90' : '#ffcdb8'} />
      {/* 眼睛 */}
      <circle cx="46" cy="78" r="5.5" fill="#3a2214" />
      <circle cx="74" cy="78" r="5.5" fill="#3a2214" />
      <circle cx="47.5" cy="76" r="1.8" fill="#fff" />
      <circle cx="75.5" cy="76" r="1.8" fill="#fff" />
      {/* 腮红 */}
      <ellipse cx="36" cy="88" rx="7" ry="4" fill="#ff9a9a" opacity="0.45" />
      <ellipse cx="84" cy="88" rx="7" ry="4" fill="#ff9a9a" opacity="0.45" />
      {/* 鼻子和嘴 */}
      <path d="M56 86 C 58 84, 62 84, 64 86 C 63 90, 57 90, 56 86 Z" fill="#f0718a" />
      <path d="M60 90 L 60 94 M60 94 C 56 97, 52 96, 50 93 M60 94 C 64 97, 68 96, 70 93" stroke="#8a4a3a" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  )
}
