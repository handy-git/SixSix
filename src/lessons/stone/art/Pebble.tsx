import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 圆滚滚的小石子：地图预览、认字卡、计数器图标和练环节题面共用 */
export function Pebble({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const rock = `ss-stone-pebble-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 84" aria-hidden focusable="false">
      <defs>
        <radialGradient id={rock} cx="34%" cy="26%" r="82%">
          <stop offset="0%" stopColor="#e7e2d8" />
          <stop offset="45%" stopColor="#aaa397" />
          <stop offset="100%" stopColor="#6b6459" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="50" cy="76" rx="34" ry="6" fill="#2c271f" opacity="0.22" />}
      <path
        d="M14 54 C 8 40, 18 22, 34 16 C 50 8, 72 10, 84 24 C 96 38, 92 60, 78 70 C 62 80, 36 80, 22 70 C 17 66, 15 60, 14 54 Z"
        fill={`url(#${rock})`}
      />
      <path d="M30 26 C 40 18, 54 16, 64 20" stroke="#f4f1ea" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.7" />
      <ellipse cx="38" cy="34" rx="7" ry="4" fill="#fff" opacity="0.35" />
    </svg>
  )
}
