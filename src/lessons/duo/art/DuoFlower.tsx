import { useId, type CSSProperties } from 'react'

interface DuoFlowerProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光、茎叶与投影的完整小花 */
  detailed?: boolean
}

/** 森林识字乐园的六瓣圆头小花，粉花瓣、黄花心、绿茎叶 */
export function DuoFlower({ className, style, detailed = true }: DuoFlowerProps) {
  const uid = useId().replace(/:/g, '')
  const petal = `ss-duo-petal-${uid}`
  const core = `ss-duo-core-${uid}`
  const leaf = `ss-duo-leaf-${uid}`
  const shine = `ss-duo-shine-${uid}`
  const petals = [0, 60, 120, 180, 240, 300]
  return (
    <svg className={className} style={style} viewBox="0 0 120 132" aria-hidden focusable="false">
      <defs>
        <radialGradient id={petal} cx="35%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#ffc2d2" />
          <stop offset="55%" stopColor="#ff9eb8" />
          <stop offset="100%" stopColor="#ef7d9c" />
        </radialGradient>
        <radialGradient id={core} cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ffe88a" />
          <stop offset="55%" stopColor="#ffc63d" />
          <stop offset="100%" stopColor="#ef9a17" />
        </radialGradient>
        <linearGradient id={leaf} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9be05a" />
          <stop offset="55%" stopColor="#5fbe3c" />
          <stop offset="100%" stopColor="#3c8f2c" />
        </linearGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="124" rx="34" ry="6" fill="#5a2a12" opacity="0.18" />}
      {detailed && (
        <>
          {/* 花茎与叶子 */}
          <path d="M60 66 C 60 84, 58 102, 60 122" stroke="#4e9b35" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M60 100 C 44 92, 34 96, 28 108 C 42 112, 54 108, 60 100 Z" fill={`url(#${leaf})`} />
          <path d="M60 112 C 76 104, 86 108, 92 120 C 78 124, 66 120, 60 112 Z" fill={`url(#${leaf})`} opacity="0.9" />
        </>
      )}
      <g transform="translate(60 52)">
        {petals.map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <ellipse
              cx="0"
              cy="-24"
              rx="15"
              ry="24"
              fill={`url(#${petal})`}
              stroke="#ef7d9c"
              strokeWidth="2"
            />
          </g>
        ))}
        <circle cx="0" cy="0" r="21" fill={`url(#${core})`} stroke="#d98610" strokeWidth="2.4" />
        <circle cx="-6" cy="-7" r="6" fill={`url(#${shine})`} opacity="0.7" />
        <circle cx="7" cy="5" r="3.4" fill="#fff" opacity="0.35" />
      </g>
    </svg>
  )
}
