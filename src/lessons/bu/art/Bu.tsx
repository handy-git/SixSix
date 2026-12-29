import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 红色禁止小标识：圆环加一道斜杠，里面一颗小糖果；地图预览、认字卡和练环节题面共用 */
export function Bu({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const ring = `ss-bu-ring-${uid}`
  const candy = `ss-bu-candy-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 160" aria-hidden focusable="false">
      <defs>
        <radialGradient id={ring} cx="38%" cy="30%" r="85%">
          <stop offset="0%" stopColor="#ff8a76" />
          <stop offset="55%" stopColor="#f2574a" />
          <stop offset="100%" stopColor="#d93a32" />
        </radialGradient>
        <radialGradient id={candy} cx="40%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#fff3d6" />
          <stop offset="100%" stopColor="#ffd18a" />
        </radialGradient>
      </defs>
      {detailed && <circle cx="80" cy="150" r="58" fill="#3a2a14" opacity="0.14" />}

      {/* 内底 */}
      <circle cx="80" cy="80" r="58" fill="#fff8ee" />
      <circle cx="80" cy="80" r="58" fill="none" stroke={`url(#${ring})`} strokeWidth="15" />

      {/* 小糖果 */}
      <g>
        <path d="M38 80 L22 66 L22 94 Z" fill={`url(#${candy})`} />
        <path d="M122 80 L138 66 L138 94 Z" fill={`url(#${candy})`} />
        <rect x="38" y="64" width="84" height="32" rx="16" fill={`url(#${candy})`} />
        <path d="M58 66 L58 94 M80 64 L80 96 M102 66 L102 94" stroke="#f2925c" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* 斜杠 */}
      <line x1="42" y1="42" x2="118" y2="118" stroke={`url(#${ring})`} strokeWidth="14" strokeLinecap="round" />

      {detailed && (
        <g fill="#ffd9a0">
          <path d="M30 34 l4 8 8 4 -8 4 -4 8 -4 -8 -8 -4 8 -4 Z" />
          <path d="M132 30 l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3 Z" />
        </g>
      )}
    </svg>
  )
}
