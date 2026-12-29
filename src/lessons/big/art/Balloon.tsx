import { useId, type CSSProperties } from 'react'

interface BalloonProps {
  className?: string
  style?: CSSProperties
  /** 吹气阶段 0–2：由外层 CSS 控制气球大小 */
  stage?: number
}

/** 圆滚滚的红气球：皮、高光、打结处和牵绳，大小随吹气阶段放大 */
export function Balloon({ className, style, stage = 0 }: BalloonProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-big-balloon-body-${uid}`
  const shine = `ss-big-balloon-shine-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 176" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="36%" cy="30%" r="82%">
          <stop offset="0%" stopColor="#ff9d8a" />
          <stop offset="42%" stopColor="#f65f54" />
          <stop offset="100%" stopColor="#d63a3a" />
        </radialGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* 牵绳 */}
      <path d="M60 116 C 56 134, 64 150, 58 170" stroke="#8a6a4a" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* 打结处 */}
      <path d="M52 108 L 60 118 L 68 108 Z" fill="#c93333" />
      {/* 气球皮 */}
      <path
        d="M60 8 C 92 8, 106 40, 106 66 C 106 92, 86 108, 60 108 C 34 108, 14 92, 14 66 C 14 40, 28 8, 60 8 Z"
        fill={`url(#${body})`}
      />
      <ellipse cx="42" cy="48" rx="13" ry="20" transform="rotate(26 42 48)" fill={`url(#${shine})`} opacity="0.7" />
      <circle cx="38" cy="40" r="5" fill="#fff" opacity="0.9" />
      <circle cx="84" cy="80" r="8" fill="#ffc2b8" opacity="0.4" />
      <title>{`气球，第 ${stage + 1} 次吹气`}</title>
    </svg>
  )
}
