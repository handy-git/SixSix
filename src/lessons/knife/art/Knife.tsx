import { useId, type CSSProperties } from 'react'

interface KnifeProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整小水果刀 */
  detailed?: boolean
}

/** 圆角钝头的卡通小水果刀：刀身圆润安全，只用来分水果 */
export function Knife({ className, style, detailed = true }: KnifeProps) {
  const uid = useId().replace(/:/g, '')
  const blade = `ss-knife-blade-${uid}`
  const handle = `ss-knife-handle-${uid}`
  const shine = `ss-knife-shine-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 150 120" aria-hidden focusable="false">
      <defs>
        <linearGradient id={blade} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f4f8fc" />
          <stop offset="55%" stopColor="#c9d9e6" />
          <stop offset="100%" stopColor="#9db9cc" />
        </linearGradient>
        <linearGradient id={handle} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff8a66" />
          <stop offset="100%" stopColor="#d94f35" />
        </linearGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="74" cy="104" rx="52" ry="8" fill="#5a2a12" opacity="0.16" />}
      {/* 刀柄 */}
      <g transform="rotate(-24 46 84)">
        <rect x="8" y="70" width="62" height="30" rx="15" fill={`url(#${handle})`} />
        <rect x="8" y="70" width="62" height="12" rx="6" fill="#ff9d7e" opacity="0.55" />
        <circle cx="26" cy="85" r="4.5" fill="#ffe9c9" />
        <circle cx="48" cy="85" r="4.5" fill="#ffe9c9" />
      </g>
      {/* 护手 */}
      <rect x="60" y="58" width="12" height="34" rx="6" fill="#c98a52" stroke="#8a552c" strokeWidth="3" transform="rotate(-24 66 75)" />
      {/* 刀身：钝头圆角，不收尖 */}
      <path
        d="M 72 62 C 92 44, 116 28, 132 24 C 140 22, 143 28, 139 35 C 128 50, 104 66, 82 76 Z"
        fill={`url(#${blade})`}
      />
      <path d="M 78 66 C 98 50, 118 36, 132 30" stroke="#7f9fb5" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M 82 72 C 100 62, 118 50, 128 40" stroke="#eef6fb" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.8" />
      {detailed && (
        <>
          <ellipse cx="108" cy="42" rx="14" ry="8" transform="rotate(-28 108 42)" fill={`url(#${shine})`} opacity="0.7" />
        </>
      )}
    </svg>
  )
}
