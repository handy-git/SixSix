import { useId, type CSSProperties } from 'react'

interface DoorLeafProps {
  className?: string
  style?: CSSProperties
}

/** 玩环节可开合的门板：木板、圆窗和门环，不带外门框（门框由场景外壳提供） */
export function DoorLeaf({ className, style }: DoorLeafProps) {
  const uid = useId().replace(/:/g, '')
  const wood = `ss-door-leaf-wood-${uid}`
  const woodDark = `ss-door-leaf-wood-dark-${uid}`
  const glass = `ss-door-leaf-glass-${uid}`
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
      {/* 门板 */}
      <path
        d="M6 176 L6 10 C6 6, 10 4, 14 4 L126 4 C130 4, 134 6, 134 10 L134 176 Z"
        fill={`url(#${wood})`}
      />
      {/* 木板拼缝 */}
      <g stroke="#7c431c" strokeWidth="2.4" opacity="0.55" fill="none">
        <path d="M50 10 L50 176" />
        <path d="M88 10 L88 176" />
      </g>
      <g stroke="#d99a5e" strokeWidth="1.4" opacity="0.5" fill="none">
        <path d="M53 12 L53 174" />
        <path d="M91 12 L91 174" />
      </g>
      {/* 下部两块门板 */}
      <rect x="16" y="108" width="30" height="50" rx="6" fill="#96551f" opacity="0.35" />
      <rect x="74" y="108" width="30" height="50" rx="6" fill="#96551f" opacity="0.35" />
      {/* 圆窗 */}
      <circle cx="70" cy="52" r="19" fill={`url(#${woodDark})`} />
      <circle cx="70" cy="52" r="14" fill={`url(#${glass})`} />
      <path d="M70 38 L70 66 M56 52 L84 52" stroke="#7a421d" strokeWidth="2.6" strokeLinecap="round" />
      {/* 门环 */}
      <circle cx="98" cy="92" r="6" fill="#f2c14e" />
      <circle cx="98" cy="92" r="6" fill="none" stroke="#b97a10" strokeWidth="2" />
      <circle cx="98" cy="106" r="10" fill="none" stroke="#f2c14e" strokeWidth="4" />
      <circle cx="98" cy="106" r="10" fill="none" stroke="#b97a10" strokeWidth="1.6" />
      {/* 合页 */}
      <g fill={`url(#${woodDark})`}>
        <rect x="0" y="46" width="10" height="16" rx="3" />
        <rect x="0" y="96" width="10" height="16" rx="3" />
      </g>
      <path d="M24 18 C20 56, 20 112, 24 164" stroke="#e7ac6d" strokeWidth="3" strokeLinecap="round" opacity="0.4" fill="none" />
    </svg>
  )
}
