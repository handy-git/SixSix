import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 做好了的小饭碗：冒热气的米饭配小碗，玩环节“饭做好了”目标图标 */
export function MealBowl({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const bowl = `ss-le-bowl-${uid}`
  const rice = `ss-le-rice-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 150" aria-hidden focusable="false">
      <defs>
        <linearGradient id={bowl} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffb07e" />
          <stop offset="100%" stopColor="#e8753a" />
        </linearGradient>
        <linearGradient id={rice} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#efe6d4" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="80" cy="138" rx="44" ry="8" fill="#3c5a2c" opacity="0.16" />}
      {/* 热气 */}
      {detailed && (
        <g stroke="#c9d6c2" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.85">
          <path d="M62 44 C 56 34, 68 28, 62 18" />
          <path d="M80 40 C 74 30, 86 24, 80 14" />
          <path d="M98 44 C 92 34, 104 28, 98 18" />
        </g>
      )}
      {/* 米饭 */}
      <path d="M40 78 C 40 56, 60 46, 80 46 C 100 46, 120 56, 120 78 Z" fill={`url(#${rice})`} />
      <circle cx="62" cy="62" r="4" fill="#fff" />
      <circle cx="80" cy="56" r="4" fill="#fff" />
      <circle cx="98" cy="62" r="4" fill="#fff" />
      {/* 碗身 */}
      <path d="M32 78 L128 78 C 126 106, 108 126, 80 126 C 52 126, 34 106, 32 78 Z" fill={`url(#${bowl})`} />
      <path d="M32 78 L128 78 C 127 86, 124 92, 121 96 L39 96 C 36 92, 33 86, 32 78 Z" fill="#fff" opacity="0.18" />
      <ellipse cx="80" cy="78" rx="48" ry="9" fill="#d8632f" />
      {detailed && (
        <g transform="translate(120 46)">
          <circle r="17" fill="#57a538" stroke="#f2ffda" strokeWidth="3.5" />
          <path d="M-8 1 L-2 7 L9 -5" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  )
}
