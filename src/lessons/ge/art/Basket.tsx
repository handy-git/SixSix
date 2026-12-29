import { useId, type CSSProperties } from 'react'

interface BasketProps {
  className?: string
  style?: CSSProperties
  /** 篮子里已经数到的果子数量（0–3） */
  count?: number
}

/** 编织小篮子： rim 上按 count 露出几个小桃子，用来点数果子 */
export function Basket({ className, style, count = 0 }: BasketProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-ge-basket-${uid}`
  const rim = `ss-ge-rim-${uid}`
  const peaches = Array.from({ length: Math.max(0, Math.min(3, count)) }, (_, i) => i)
  const slots = [
    { x: 46, y: 30 },
    { x: 75, y: 24 },
    { x: 104, y: 30 },
  ]
  return (
    <svg className={className} style={style} viewBox="0 0 150 120" aria-hidden focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d99a55" />
          <stop offset="55%" stopColor="#c17f3c" />
          <stop offset="100%" stopColor="#96602a" />
        </linearGradient>
        <linearGradient id={rim} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8ac66" />
          <stop offset="100%" stopColor="#b97634" />
        </linearGradient>
      </defs>
      {peaches.map((_, i) => {
        const slot = slots[i]!
        return (
          <g key={i} transform={`translate(${slot.x} ${slot.y})`}>
            <circle r="17" fill="#ff9d76" />
            <circle r="17" fill="#cf4a3a" opacity="0.18" />
            <path d="M0 -12 C -1 -4, -1 4, 0 12" stroke="#d85645" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.55" />
            <path d="M2 -10 C 6 -18, 14 -18, 18 -15 C 15 -8, 8 -6, 2 -10 Z" fill="#6fc34a" />
          </g>
        )
      })}
      {/* 篮身 */}
      <path d="M22 48 L128 48 L114 108 Q75 118 36 108 Z" fill={`url(#${body})`} />
      {/* 编织纹 */}
      <path d="M30 62 L120 62 M33 76 L117 76 M36 90 L114 90" stroke="#8a552c" strokeWidth="2.4" opacity="0.5" fill="none" />
      <path d="M46 50 L40 106 M75 50 L75 112 M104 50 L110 106" stroke="#8a552c" strokeWidth="2.4" opacity="0.4" fill="none" />
      {/* 篮口沿 */}
      <rect x="16" y="40" width="118" height="16" rx="8" fill={`url(#${rim})`} />
      <path d="M20 44 L130 44" stroke="#f2c188" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
    </svg>
  )
}
