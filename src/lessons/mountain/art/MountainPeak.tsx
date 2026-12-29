import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 小山插画：地图预览、认字卡和练环节题面共用 */
export function MountainPeak({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const hill = `ss-mountain-peak-hill-${uid}`
  const hillFar = `ss-mountain-peak-far-${uid}`
  const snow = `ss-mountain-peak-snow-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 130" aria-hidden focusable="false">
      <defs>
        <linearGradient id={hill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7fcf7c" />
          <stop offset="55%" stopColor="#54ab63" />
          <stop offset="100%" stopColor="#2f7d50" />
        </linearGradient>
        <linearGradient id={hillFar} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b7e3a7" />
          <stop offset="100%" stopColor="#74bb7e" />
        </linearGradient>
        <linearGradient id={snow} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#d7f0e4" />
        </linearGradient>
      </defs>
      {detailed && (
        <>
          <circle cx="126" cy="28" r="18" fill="#ffe57d" opacity="0.95" />
          <circle cx="126" cy="28" r="26" fill="#fff0a8" opacity="0.35" />
          <g fill="#ffffff" opacity="0.9">
            <ellipse cx="42" cy="30" rx="19" ry="8" />
            <ellipse cx="30" cy="34" rx="13" ry="7" />
            <ellipse cx="54" cy="34" rx="13" ry="6" />
          </g>
        </>
      )}
      <path d="M6 114 C 34 82, 50 74, 70 94 C 88 110, 104 106, 122 90 C 136 78, 148 82, 158 94 L 158 122 L 4 122 Z" fill={`url(#${hillFar})`} opacity="0.85" />
      <path d="M10 116 L 48 62 L 64 78 L 84 34 L 106 68 L 120 56 L 150 116 Z" fill={`url(#${hill})`} />
      <path d="M84 34 L 98 58 L 88 55 L 82 66 L 75 54 L 64 58 Z" fill={`url(#${snow})`} opacity="0.92" />
      <path d="M84 34 L 98 58 L 88 55 L 82 66 L 75 54 L 64 58 Z" fill="none" stroke="#e6f7ec" strokeWidth="2" strokeLinejoin="round" opacity="0.7" />
      <path d="M40 116 C 64 104, 96 104, 126 116" fill="none" stroke="#d7f0c0" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      {detailed && (
        <>
          <path d="M26 46 Q 30 40 36 42 Q 40 44 44 44" fill="none" stroke="#3d8a56" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M30 42 Q 33 38 37 39" fill="none" stroke="#3d8a56" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}
