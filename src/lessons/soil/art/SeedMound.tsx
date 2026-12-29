import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 还没盖好土的小种子：土里露出一粒种子和一点点绿芽尖 */
export function SeedMound({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const soil = `ss-soil-seed-soil-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 130" aria-hidden focusable="false">
      <defs>
        <linearGradient id={soil} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b57a45" />
          <stop offset="100%" stopColor="#6c3f1b" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="80" cy="116" rx="58" ry="9" fill="#2c1c0d" opacity="0.2" />}
      <path d="M22 116 C 34 90, 54 78, 80 78 C 106 78, 126 90, 138 116 Z" fill={`url(#${soil})`} />
      {/* 种子半露在土面上 */}
      <ellipse cx="80" cy="84" rx="11" ry="14" fill="#7a4a20" transform="rotate(12 80 84)" />
      <ellipse cx="77" cy="80" rx="3" ry="5" fill="#a9743f" opacity="0.8" />
      {/* 刚冒尖的小绿芽 */}
      <path d="M80 72 C 80 66, 81 62, 84 58" stroke="#6fb84a" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="85" cy="57" r="3.5" fill="#7cc456" />
    </svg>
  )
}
