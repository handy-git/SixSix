import { useId, type CSSProperties } from 'react'

interface DoorProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整立体木门 */
  detailed?: boolean
}

/** 一扇暖棕色的小木门：门框、木板、圆窗和门环，地图预览与认环节用 */
export function Door({ className, style, detailed = true }: DoorProps) {
  const uid = useId().replace(/:/g, '')
  const wood = `ss-door-wood-${uid}`
  const woodDark = `ss-door-wood-dark-${uid}`
  const glass = `ss-door-glass-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 140 180" aria-hidden focusable="false">
      <defs>
        <linearGradient id={wood} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#c98a4e" />
          <stop offset="45%" stopColor="#a86532" />
          <stop offset="100%" stopColor="#8a4c22" />
        </linearGradient>
        <linearGradient id={woodDark} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7a421d" />
          <stop offset="100%" stopColor="#5e3012" />
        </linearGradient>
        <radialGradient id={glass} cx="40%" cy="32%" r="80%">
          <stop offset="0%" stopColor="#fff3c4" />
          <stop offset="100%" stopColor="#f2b95a" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="70" cy="171" rx="46" ry="7" fill="#5a2a12" opacity="0.18" />}
      {/* 门框 */}
      <path
        d="M18 172 L18 34 C18 16, 38 6, 70 6 C102 6, 122 16, 122 34 L122 172 Z"
        fill={`url(#${woodDark})`}
      />
      {/* 门板 */}
      <path
        d="M28 168 L28 38 C28 24, 44 15, 70 15 C96 15, 112 24, 112 38 L112 168 Z"
        fill={`url(#${wood})`}
      />
      {/* 木板拼缝 */}
      <g stroke="#7c431c" strokeWidth="2.4" opacity="0.55" fill="none">
        <path d="M52 22 L52 168" />
        <path d="M88 22 L88 168" />
      </g>
      <g stroke="#d99a5e" strokeWidth="1.4" opacity="0.5" fill="none">
        <path d="M55 24 L55 166" />
        <path d="M91 24 L91 166" />
      </g>
      {/* 下部两块门板 */}
      <rect x="36" y="108" width="30" height="48" rx="6" fill="#96551f" opacity="0.35" />
      <rect x="74" y="108" width="30" height="48" rx="6" fill="#96551f" opacity="0.35" />
      {/* 圆窗 */}
      <circle cx="70" cy="52" r="19" fill={`url(#${woodDark})`} />
      <circle cx="70" cy="52" r="14" fill={`url(#${glass})`} />
      <path d="M70 38 L70 66 M56 52 L84 52" stroke="#7a421d" strokeWidth="2.6" strokeLinecap="round" />
      {/* 门环 */}
      <circle cx="96" cy="92" r="6" fill="#f2c14e" />
      <circle cx="96" cy="92" r="6" fill="none" stroke="#b97a10" strokeWidth="2" />
      <circle cx="96" cy="106" r="10" fill="none" stroke="#f2c14e" strokeWidth="4" />
      <circle cx="96" cy="106" r="10" fill="none" stroke="#b97a10" strokeWidth="1.6" />
      {/* 合页 */}
      <g fill={`url(#${woodDark})`}>
        <rect x="22" y="46" width="10" height="16" rx="3" />
        <rect x="22" y="96" width="10" height="16" rx="3" />
      </g>
      {detailed && (
        <path d="M36 30 C32 60, 32 110, 36 158" stroke="#e7ac6d" strokeWidth="3" strokeLinecap="round" opacity="0.4" fill="none" />
      )}
    </svg>
  )
}
