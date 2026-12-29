import { useId, type CSSProperties } from 'react'

interface BackpackProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整背包 */
  detailed?: boolean
}

/** 出门去公园的小背包：暖橙色包身，前面小口袋，两侧放水壶位 */
export function Backpack({ className, style, detailed = true }: BackpackProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-go-pack-body-${uid}`
  const pocket = `ss-go-pack-pocket-${uid}`
  const strap = `ss-go-pack-strap-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 150" aria-hidden focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffb45c" />
          <stop offset="55%" stopColor="#f28a2e" />
          <stop offset="100%" stopColor="#d96f1f" />
        </linearGradient>
        <linearGradient id={pocket} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7ec850" />
          <stop offset="100%" stopColor="#55a838" />
        </linearGradient>
        <linearGradient id={strap} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8a4d1c" />
          <stop offset="100%" stopColor="#6f3a12" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="80" cy="138" rx="52" ry="8" fill="#3a2410" opacity="0.22" />}
      {/* 背带 */}
      <path d="M44 34 C 30 46, 28 78, 36 104" stroke={`url(#${strap})`} strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M116 34 C 130 46, 132 78, 124 104" stroke={`url(#${strap})`} strokeWidth="10" fill="none" strokeLinecap="round" />
      {/* 包身 */}
      <path d="M40 40 C 40 24, 120 24, 120 40 L124 110 C 124 128, 104 136, 80 136 C 56 136, 36 128, 36 110 Z" fill={`url(#${body})`} stroke="#b85f1a" strokeWidth="3" />
      {/* 顶部提手 */}
      <path d="M66 26 C 66 14, 94 14, 94 26" stroke="#b85f1a" strokeWidth="7" fill="none" strokeLinecap="round" />
      {/* 前袋 */}
      <path d="M54 86 C 54 78, 106 78, 106 86 L106 112 C 106 122, 94 126, 80 126 C 66 126, 54 122, 54 112 Z" fill={`url(#${pocket})`} stroke="#3f7d28" strokeWidth="3" />
      <path d="M54 90 C 66 96, 94 96, 106 90" stroke="#3f7d28" strokeWidth="3" fill="none" />
      {/* 拉链头 */}
      <circle cx="80" cy="70" r="5" fill="#ffe6b8" stroke="#b85f1a" strokeWidth="2" />
      <path d="M80 75 L80 82" stroke="#b85f1a" strokeWidth="3" strokeLinecap="round" />
      {/* 高光 */}
      <path d="M48 44 C 52 38, 62 36, 70 36" stroke="#ffd98a" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.6" />
    </svg>
  )
}
