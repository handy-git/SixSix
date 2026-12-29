import { useId, type CSSProperties } from 'react'

interface CarProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光、地面投影的完整小汽车 */
  detailed?: boolean
}

/** 暖橙色的卡通小汽车：侧面车身、圆弧车窗、两只圆轮子，地图预览与题面装饰用 */
export function Car({ className, style, detailed = true }: CarProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-car-body-${uid}`
  const shine = `ss-car-shine-${uid}`
  const hub = `ss-car-hub-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 120" aria-hidden focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff9a5a" />
          <stop offset="55%" stopColor="#f46a34" />
          <stop offset="100%" stopColor="#d8431f" />
        </linearGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={hub} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe98a" />
          <stop offset="100%" stopColor="#f2b83a" />
        </linearGradient>
      </defs>

      {detailed && <ellipse cx="80" cy="110" rx="62" ry="7" fill="#2a1c10" opacity="0.18" />}

      {/* 车顶与车厢 */}
      <path
        d="M42 66 C 44 44, 58 30, 80 30 C 102 30, 116 44, 118 66 L 118 72 L 42 72 Z"
        fill={`url(#${body})`}
      />
      {/* 车窗 */}
      <path
        d="M52 62 C 54 48, 63 38, 76 38 L 76 62 Z"
        fill="#cdeffb"
      />
      <path
        d="M84 38 C 97 38, 106 48, 108 62 L 84 62 Z"
        fill="#cdeffb"
      />
      <path d="M80 38 L 80 62" stroke="#f46a34" strokeWidth="3" />

      {/* 下车身 */}
      <path
        d="M18 70 C 18 66, 22 63, 28 63 L 132 63 C 138 63, 142 66, 142 71 L 142 92 C 142 96, 139 98, 134 98 L 26 98 C 21 98, 18 96, 18 92 Z"
        fill={`url(#${body})`}
      />
      {/* 车头灯与尾灯 */}
      <rect x="133" y="70" width="8" height="10" rx="3" fill="#ffe98a" />
      <rect x="19" y="70" width="7" height="10" rx="3" fill="#ff5d55" />

      {detailed && (
        <>
          <ellipse cx="48" cy="72" rx="16" ry="7" fill={`url(#${shine})`} opacity="0.55" />
          <circle cx="118" cy="84" r="5" fill="#ffb98a" opacity="0.35" />
        </>
      )}

      {/* 轮子 */}
      {[48, 112].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="96" r="16" fill="#3a3a40" />
          <circle cx={cx} cy="96" r="9" fill={`url(#${hub})`} />
          <circle cx={cx} cy="96" r="3" fill="#8a5a2c" />
          <path d={`M${cx} 87 L ${cx} 105 M ${cx - 9} 96 L ${cx + 9} 96`} stroke="#8a5a2c" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  )
}
