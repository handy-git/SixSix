import { useId, type CSSProperties } from 'react'

interface BalloonProps {
  className?: string
  style?: CSSProperties
  /** 气球颜色：玫红 / 天蓝 / 柠黄 */
  tone?: 'rose' | 'blue' | 'lemon'
  /** 是否带高光与投影的完整气球 */
  detailed?: boolean
}

const TONES = {
  rose: { light: '#ff9d8a', mid: '#f65f54', dark: '#d63a3a', glow: '#ffc2b8' },
  blue: { light: '#8ecdfb', mid: '#4a9be8', dark: '#2f6fc4', glow: '#c3e4ff' },
  lemon: { light: '#ffe07a', mid: '#f6b833', dark: '#d9921a', glow: '#ffeeb8' },
} as const

/** 圆滚滚的小气球：皮、高光、打结处和弯弯牵绳，可换三种暖色 */
export function Balloon({ className, style, tone = 'rose', detailed = true }: BalloonProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-air-balloon-body-${uid}`
  const shine = `ss-air-balloon-shine-${uid}`
  const colors = TONES[tone]
  return (
    <svg className={className} style={style} viewBox="0 0 120 176" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="36%" cy="30%" r="82%">
          <stop offset="0%" stopColor={colors.light} />
          <stop offset="42%" stopColor={colors.mid} />
          <stop offset="100%" stopColor={colors.dark} />
        </radialGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="170" rx="26" ry="5" fill="#5a2a12" opacity="0.16" />}
      {/* 弯弯牵绳 */}
      <path d="M60 116 C 55 134, 65 150, 58 170" stroke="#8a6a4a" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* 打结处 */}
      <path d="M52 108 L 60 118 L 68 108 Z" fill={colors.dark} />
      {/* 气球皮 */}
      <path
        d="M60 8 C 92 8, 106 40, 106 66 C 106 92, 86 108, 60 108 C 34 108, 14 92, 14 66 C 14 40, 28 8, 60 8 Z"
        fill={`url(#${body})`}
      />
      <ellipse cx="42" cy="48" rx="13" ry="20" transform="rotate(26 42 48)" fill={`url(#${shine})`} opacity="0.7" />
      <circle cx="38" cy="40" r="5" fill="#fff" opacity="0.9" />
      <circle cx="84" cy="80" r="8" fill={colors.glow} opacity="0.4" />
    </svg>
  )
}
