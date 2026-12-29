import { useId, type CSSProperties } from 'react'

type JewelColor = 'red' | 'blue' | 'green'

interface JewelProps {
  className?: string
  style?: CSSProperties
  color?: JewelColor
}

const PALETTE: Record<JewelColor, { top: string; body: string; deep: string }> = {
  red: { top: '#ff8a70', body: '#f7403a', deep: '#c21622' },
  blue: { top: '#8ec9ff', body: '#4fa8f0', deep: '#1f6fc0' },
  green: { top: '#b6ec86', body: '#7cc94f', deep: '#3f9335' },
}

/** 王冠上的一颗宝石：金色底托配一颗彩色切面宝石 */
export function Jewel({ className, style, color = 'red' }: JewelProps) {
  const uid = useId().replace(/:/g, '')
  const gem = `ss-king-gem-${uid}`
  const palette = PALETTE[color]
  return (
    <svg className={className} style={style} viewBox="0 0 64 64" aria-hidden focusable="false">
      <defs>
        <radialGradient id={gem} cx="36%" cy="28%" r="82%">
          <stop offset="0%" stopColor={palette.top} />
          <stop offset="55%" stopColor={palette.body} />
          <stop offset="100%" stopColor={palette.deep} />
        </radialGradient>
      </defs>
      {/* 金托 */}
      <path d="M20 44 L32 56 L44 44 Z" fill="#f6b92e" stroke="#b87a10" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="18" y="42" width="28" height="7" rx="3" fill="#f6b92e" stroke="#b87a10" strokeWidth="2.2" />
      {/* 宝石 */}
      <path d="M32 10 L46 22 L40 40 L24 40 L18 22 Z" fill={`url(#${gem})`} stroke={palette.deep} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M18 22 L46 22" stroke={palette.deep} strokeWidth="1.8" opacity="0.5" />
      <path d="M32 10 L32 40" stroke={palette.deep} strokeWidth="1.6" opacity="0.45" />
      <ellipse cx="26" cy="20" rx="5" ry="7" transform="rotate(-18 26 20)" fill="#fff" opacity="0.6" />
    </svg>
  )
}
