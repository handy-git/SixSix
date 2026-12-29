import { useId, type CSSProperties } from 'react'

interface PlankProps {
  className?: string
  style?: CSSProperties
  /** 木板深浅，区分三块 */
  tone?: 'light' | 'mid' | 'warm'
  detailed?: boolean
}

const TONES = {
  light: { fill: '#e6ac68', edge: '#9a6228', grain: '#c98b45' },
  mid: { fill: '#cf8f47', edge: '#8a531f', grain: '#b57736' },
  warm: { fill: '#d99a55', edge: '#9a6228', grain: '#bd8040' },
} as const

/** 一块圆角木板：玩环节里被点中后搭到工作台上 */
export function Plank({ className, style, tone = 'mid', detailed = true }: PlankProps) {
  const uid = useId().replace(/:/g, '')
  const fill = `ss-work-plank-${uid}`
  const palette = TONES[tone]
  return (
    <svg className={className} style={style} viewBox="0 0 120 44" aria-hidden focusable="false">
      <defs>
        <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.fill} />
          <stop offset="100%" stopColor={palette.grain} />
        </linearGradient>
      </defs>
      <rect x="4" y="8" width="112" height="28" rx="10" fill={`url(#${fill})`} stroke={palette.edge} strokeWidth="3" />
      <path d="M18 18 L102 18" stroke={palette.grain} strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <path d="M18 28 L88 28" stroke={palette.grain} strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
      {detailed && <circle cx="22" cy="22" r="3" fill={palette.edge} opacity="0.6" />}
    </svg>
  )
}
