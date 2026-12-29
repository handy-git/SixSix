import { useId, type CSSProperties } from 'react'

type BlockColor = 'red' | 'blue' | 'yellow'

interface BlockProps {
  className?: string
  style?: CSSProperties
  color?: BlockColor
}

const PALETTE: Record<BlockColor, { top: string; body: string; deep: string }> = {
  red: { top: '#ff9a86', body: '#f75c4e', deep: '#c22a24' },
  blue: { top: '#92cfff', body: '#4fa8f0', deep: '#1f6fc0' },
  yellow: { top: '#ffe88a', body: '#f6c92e', deep: '#c28a10' },
}

/** 一块圆角积木玩具：圆润厚实，带高光和顶面小凸点 */
export function Block({ className, style, color = 'red' }: BlockProps) {
  const uid = useId().replace(/:/g, '')
  const brick = `ss-tall-brick-${uid}`
  const palette = PALETTE[color]
  return (
    <svg className={className} style={style} viewBox="0 0 80 64" aria-hidden focusable="false">
      <defs>
        <linearGradient id={brick} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.top} />
          <stop offset="55%" stopColor={palette.body} />
          <stop offset="100%" stopColor={palette.deep} />
        </linearGradient>
      </defs>
      <rect x="6" y="14" width="68" height="40" rx="10" fill={`url(#${brick})`} stroke={palette.deep} strokeWidth="2.5" />
      {/* 顶面凸点 */}
      <circle cx="24" cy="14" r="7" fill={palette.top} stroke={palette.deep} strokeWidth="2.2" />
      <circle cx="40" cy="14" r="7" fill={palette.top} stroke={palette.deep} strokeWidth="2.2" />
      <circle cx="56" cy="14" r="7" fill={palette.top} stroke={palette.deep} strokeWidth="2.2" />
      {/* 高光 */}
      <path d="M16 28 Q40 22 64 28" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.45" fill="none" />
    </svg>
  )
}
