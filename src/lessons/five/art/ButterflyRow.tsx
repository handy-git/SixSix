import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 地图/选字页预览：五只小蝴蝶歇在一排小花上 */
export function ButterflyRow({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const wing = `ss-five-row-wing-${uid}`
  const flowers = [
    { x: 26, c: '#ffd6e2' },
    { x: 62, c: '#fff6b0' },
    { x: 98, c: '#d6efff' },
    { x: 134, c: '#ffe1d6' },
    { x: 170, c: '#e6d6ff' },
  ] as const
  const butterflies = [
    { x: 18, y: 24, s: 0.7 },
    { x: 55, y: 16, s: 0.78 },
    { x: 92, y: 24, s: 0.7 },
    { x: 129, y: 16, s: 0.78 },
    { x: 166, y: 24, s: 0.7 },
  ] as const
  return (
    <svg className={className} style={style} viewBox="0 0 200 130" aria-hidden focusable="false">
      <defs>
        <linearGradient id={wing} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffc6e0" />
          <stop offset="55%" stopColor="#f794c4" />
          <stop offset="100%" stopColor="#d96aa8" />
        </linearGradient>
      </defs>
      {detailed && <circle cx="176" cy="22" r="14" fill="#ffe57d" opacity="0.9" />}
      {/* 一排小花 */}
      {flowers.map((f, i) => (
        <g key={i} transform={`translate(${f.x} 88)`}>
          <path d="M0 0 L0 30" stroke="#57a538" strokeWidth="3" strokeLinecap="round" />
          {[0, 72, 144, 216, 288].map((deg) => (
            <circle key={deg} cx={6 * Math.cos((deg * Math.PI) / 180)} cy={6 * Math.sin((deg * Math.PI) / 180)} r="5" fill={f.c} />
          ))}
          <circle cx="0" cy="0" r="5" fill="#ffb52e" />
        </g>
      ))}
      {/* 五只小蝴蝶 */}
      {butterflies.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) scale(${b.s})`}>
          <path d="M28 12 C 10 0, -2 6, 0 22 C 2 34, 16 36, 26 30 Z" fill={`url(#${wing})`} />
          <path d="M32 12 C 50 0, 62 6, 60 22 C 58 34, 44 36, 34 30 Z" fill={`url(#${wing})`} />
          <ellipse cx="30" cy="26" rx="4.5" ry="15" fill="#6b4a2f" />
          <circle cx="30" cy="12" r="5.5" fill="#6b4a2f" />
          <circle cx="28.4" cy="11" r="1.7" fill="#3a2708" />
          <circle cx="31.6" cy="11" r="1.7" fill="#3a2708" />
          <path d="M27 8 C 23 2, 20 1, 18 0" stroke="#6b4a2f" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M33 8 C 37 2, 40 1, 42 0" stroke="#6b4a2f" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </g>
      ))}
    </svg>
  )
}
