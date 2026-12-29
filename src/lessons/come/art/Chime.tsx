import type { CSSProperties } from 'react'

interface ChimeProps {
  className?: string
  style?: CSSProperties
  /** 三只风铃分别用暖橙、青蓝、粉紫三种颜色 */
  variant?: 0 | 1 | 2
}

const PALETTE = [
  { dome: '#ff9d6c', domeDark: '#e8733f', sail: '#ffd0a6' },
  { dome: '#6fc7e8', domeDark: '#3f9ec9', sail: '#c9ecf7' },
  { dome: '#c9a4ec', domeDark: '#9a6fc9', sail: '#e9d8f7' },
] as const

/** 小风铃：门檐下迎客的小道具，点亮后铃身变暖黄高光 */
export function Chime({ className, style, variant = 0 }: ChimeProps) {
  const palette = PALETTE[variant] ?? PALETTE[0]!
  return (
    <svg className={className} style={style} viewBox="0 0 80 122" aria-hidden focusable="false">
      <line x1="40" y1="0" x2="40" y2="22" stroke="#8a6a45" strokeWidth="4" strokeLinecap="round" />
      <rect x="26" y="20" width="28" height="10" rx="5" fill="#a8794a" />
      <path
        d="M20 36 Q20 26 40 26 Q60 26 60 36 L60 46 Q60 54 51 54 L29 54 Q20 54 20 46 Z"
        fill={palette.dome}
      />
      <path d="M26 34 Q30 29 40 29 Q50 29 54 34" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
      <line x1="40" y1="54" x2="40" y2="74" stroke="#8a6a45" strokeWidth="3" strokeLinecap="round" />
      <circle cx="40" cy="78" r="7" fill={palette.domeDark} />
      <path d="M40 88 L53 106 L40 118 L27 106 Z" fill={palette.sail} />
      <path d="M40 88 L40 118" stroke={palette.domeDark} strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
    </svg>
  )
}
