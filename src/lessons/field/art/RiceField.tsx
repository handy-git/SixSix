import { useId, type CSSProperties } from 'react'

interface RiceFieldProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整稻田 */
  detailed?: boolean
}

/** 分成四小块的稻田：地图预览、认字卡和练环节题面共用 */
export function RiceField({ className, style, detailed = true }: RiceFieldProps) {
  const uid = useId().replace(/:/g, '')
  const soil = `ss-field-field-soil-${uid}`
  const field = `ss-field-field-meadow-${uid}`
  const ridge = `ss-field-field-ridge-${uid}`

  return (
    <svg className={className} style={style} viewBox="0 0 160 140" aria-hidden focusable="false">
      <defs>
        <linearGradient id={soil} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b98a52" />
          <stop offset="100%" stopColor="#8a5f33" />
        </linearGradient>
        <linearGradient id={field} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9fe36a" />
          <stop offset="100%" stopColor="#5fbb3f" />
        </linearGradient>
        <linearGradient id={ridge} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a97c47" />
          <stop offset="100%" stopColor="#7d5529" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="80" cy="128" rx="58" ry="8" fill="#2c3a1c" opacity="0.18" />}
      {/* 田块外框（大口框） */}
      <rect x="22" y="18" width="116" height="104" rx="10" fill={`url(#${soil})`} />
      {/* 四块田 */}
      <rect x="31" y="27" width="44" height="40" rx="5" fill={`url(#${field})`} />
      <rect x="85" y="27" width="44" height="40" rx="5" fill={`url(#${field})`} />
      <rect x="31" y="77" width="44" height="35" rx="5" fill={`url(#${field})`} />
      <rect x="85" y="77" width="44" height="35" rx="5" fill={`url(#${field})`} />
      {/* 中间的田埂（一横一竖） */}
      <rect x="77" y="27" width="6" height="85" fill={`url(#${ridge})`} />
      <rect x="31" y="69" width="98" height="6" fill={`url(#${ridge})`} />
      {/* 四棵小苗 */}
      {[
        { x: 53, y: 47 },
        { x: 107, y: 47 },
        { x: 53, y: 94 },
        { x: 107, y: 94 },
      ].map((seedling) => (
        <g key={`${seedling.x}-${seedling.y}`} transform={`translate(${seedling.x} ${seedling.y})`}>
          <path d="M0 0 C -2 -8, -7 -12, -12 -13 C -7 -8, -3 -4, 0 1 Z" fill="#3f9335" />
          <path d="M0 0 C 2 -8, 7 -12, 12 -13 C 7 -8, 3 -4, 0 1 Z" fill="#4fad42" />
          <path d="M0 2 V -7" stroke="#2f7d2c" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  )
}
