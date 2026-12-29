import { useId, type CSSProperties } from 'react'

export type SnackKind = 'candy' | 'cookie' | 'cake'

interface SnackProps {
  kind: SnackKind
  className?: string
  style?: CSSProperties
}

/** 桌上的三种小点心：糖果、饼干、小蛋糕；玩环节可点击目标与练环节题面共用 */
export function Snack({ kind, className, style }: SnackProps) {
  const uid = useId().replace(/:/g, '')
  const base = `ss-bu-snack-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden focusable="false">
      <defs>
        <radialGradient id={`${base}-candy`} cx="40%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#fff3d6" />
          <stop offset="100%" stopColor="#ffd18a" />
        </radialGradient>
        <radialGradient id={`${base}-cookie`} cx="40%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#f3c98a" />
          <stop offset="100%" stopColor="#d89a52" />
        </radialGradient>
        <linearGradient id={`${base}-cake`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe9f0" />
          <stop offset="100%" stopColor="#f7b8cd" />
        </linearGradient>
      </defs>

      {kind === 'candy' && (
        <g>
          <path d="M34 50 L16 34 L16 66 Z" fill={`url(#${base}-candy)`} />
          <path d="M66 50 L84 34 L84 66 Z" fill={`url(#${base}-candy)`} />
          <rect x="34" y="34" width="32" height="32" rx="16" fill={`url(#${base}-candy)`} />
          <path d="M44 36 L44 64 M56 36 L56 64" stroke="#f2925c" strokeWidth="5" strokeLinecap="round" />
        </g>
      )}

      {kind === 'cookie' && (
        <g>
          <circle cx="50" cy="52" r="30" fill={`url(#${base}-cookie)`} />
          <circle cx="40" cy="44" r="4.5" fill="#8a5226" />
          <circle cx="58" cy="40" r="4" fill="#8a5226" />
          <circle cx="56" cy="60" r="5" fill="#8a5226" />
          <circle cx="38" cy="60" r="3.5" fill="#8a5226" />
          <circle cx="50" cy="52" r="2.5" fill="#8a5226" />
        </g>
      )}

      {kind === 'cake' && (
        <g>
          <path d="M28 46 Q28 30 50 30 Q72 30 72 46 L72 70 L28 70 Z" fill={`url(#${base}-cake)`} />
          <path d="M28 46 Q38 54 50 46 Q62 54 72 46 L72 56 Q62 62 50 56 Q38 62 28 56 Z" fill="#fff6f9" />
          <rect x="46" y="18" width="8" height="14" rx="4" fill="#f2574a" />
          <circle cx="50" cy="16" r="4" fill="#ffd9a0" />
        </g>
      )}
    </svg>
  )
}
