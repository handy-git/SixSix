import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 地图/选字页预览：三只小鸟并排站在树枝上 */
export function BirdRow({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-three-row-body-${uid}`
  const wing = `ss-three-row-wing-${uid}`
  const birds = [
    { x: 18, y: 34, s: 0.86 },
    { x: 76, y: 26, s: 1 },
    { x: 136, y: 34, s: 0.86 },
  ] as const
  return (
    <svg className={className} style={style} viewBox="0 0 200 130" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="36%" cy="28%" r="84%">
          <stop offset="0%" stopColor="#ffe98a" />
          <stop offset="45%" stopColor="#ffd04e" />
          <stop offset="100%" stopColor="#ee9f22" />
        </radialGradient>
        <linearGradient id={wing} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8ec9f6" />
          <stop offset="100%" stopColor="#3f83c8" />
        </linearGradient>
      </defs>
      {detailed && <circle cx="164" cy="26" r="16" fill="#ffe57d" opacity="0.9" />}
      {/* 树枝 */}
      <path d="M10 104 C 60 96, 130 96, 190 102" stroke="#8a552c" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M10 104 C 60 96, 130 96, 190 102" stroke="#a86a3a" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
      {birds.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) scale(${b.s})`}>
          <path d="M10 30 C 0 26, -2 18, 0 12 C 8 14, 16 18, 22 24 Z" fill="#f0a626" />
          <ellipse cx="34" cy="36" rx="26" ry="23" fill={`url(#${body})`} />
          <path d="M28 32 C 18 30, 12 36, 15 46 C 21 52, 31 50, 36 42 C 38 36, 34 32, 28 32 Z" fill={`url(#${wing})`} />
          <circle cx="42" cy="24" r="5.4" fill="#ffffff" />
          <circle cx="43.5" cy="25" r="3" fill="#3a2708" />
          <path d="M48 28 L 58 32 L 48 36 Z" fill="#ef8a1c" />
          <path d="M28 56 L 28 64 M 38 56 L 38 64" stroke="#f29a24" strokeWidth="3.6" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  )
}
