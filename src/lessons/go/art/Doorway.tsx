import { useId, type CSSProperties } from 'react'

interface DoorwayProps {
  className?: string
  style?: CSSProperties
  /** 是否带投影 */
  detailed?: boolean
}

/** 出门的小门口：木门半开，门内透暖光，门前一级小台阶 */
export function Doorway({ className, style, detailed = true }: DoorwayProps) {
  const uid = useId().replace(/:/g, '')
  const door = `ss-go-door-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 130 140" aria-hidden focusable="false">
      <defs>
        <linearGradient id={door} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a86a38" />
          <stop offset="100%" stopColor="#7a4a28" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="65" cy="128" rx="42" ry="8" fill="#3a2410" opacity="0.2" />}
      {/* 门框与暖光 */}
      <rect x="28" y="12" width="74" height="108" rx="8" fill="#f0d9b4" stroke="#d9b271" strokeWidth="4" />
      <path d="M38 116 L38 26 C38 20, 92 20, 92 26 L92 116 Z" fill="#ffe9b8" />
      {/* 半开的门板 */}
      <path d="M38 26 L16 18 L16 110 L38 116 Z" fill={`url(#${door})`} stroke="#7a4a28" strokeWidth="3" />
      <circle cx="24" cy="66" r="3" fill="#ffe6b8" />
      {/* 台阶 */}
      <rect x="20" y="116" width="90" height="12" rx="5" fill="#e4c07e" stroke="#c1965a" strokeWidth="3" />
      {/* 门上小窗 */}
      <rect x="52" y="34" width="26" height="28" rx="7" fill="#9be8fb" stroke="#8a5a2c" strokeWidth="3" />
    </svg>
  )
}
