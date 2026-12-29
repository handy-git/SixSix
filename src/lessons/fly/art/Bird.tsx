import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 展翅飞翔的小鸟：暖橙色身子、米色肚皮、一只扬起的翅膀；地图预览、认字卡和练环节题面共用 */
export function Bird({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-fly-body-${uid}`
  const wing = `ss-fly-wing-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 150" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="30%" r="88%">
          <stop offset="0%" stopColor="#ffd9a0" />
          <stop offset="58%" stopColor="#ffb26b" />
          <stop offset="100%" stopColor="#f28a3d" />
        </radialGradient>
        <linearGradient id={wing} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f2924a" />
          <stop offset="100%" stopColor="#d96f2a" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="80" cy="138" rx="46" ry="8" fill="#3a2a14" opacity="0.16" />}

      {/* 尾羽 */}
      <path d="M48 76 C 30 66, 18 64, 8 70 C 20 78, 34 82, 48 82 Z" fill={`url(#${wing})`} />
      <path d="M48 86 C 32 86, 20 92, 14 100 C 26 100, 38 96, 50 92 Z" fill="#d96f2a" />
      <path d="M50 70 C 34 60, 24 56, 16 56 C 26 64, 36 68, 50 72 Z" fill="#f2924a" />

      {/* 扬起的翅膀 */}
      <path
        d="M70 72 C 56 46, 42 30, 26 22 C 38 44, 52 60, 72 78 Z"
        fill={`url(#${wing})`}
        stroke="#c95f22"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* 身体 */}
      <ellipse cx="80" cy="84" rx="34" ry="24" fill={`url(#${body})`} />
      <ellipse cx="82" cy="92" rx="22" ry="12" fill="#ffe8c8" opacity="0.9" />

      {/* 头 */}
      <circle cx="102" cy="68" r="20" fill={`url(#${body})`} />

      {/* 喙 */}
      <path d="M119 63 L 138 69 L 119 77 Z" fill="#f28a1f" stroke="#d96f2a" strokeWidth="2" strokeLinejoin="round" />

      {detailed && (
        <>
          <circle cx="106" cy="64" r="4.5" fill="#3a2414" />
          <circle cx="107.5" cy="62.5" r="1.5" fill="#fff" />
          <ellipse cx="96" cy="74" rx="5" ry="3.5" fill="#f7a89a" opacity="0.6" />
        </>
      )}
    </svg>
  )
}
