import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 搭好了的积木塔：三块暖色积木叠成小塔，玩环节“积木搭好了”目标图标 */
export function Blocks({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const red = `ss-le-block-red-${uid}`
  const yellow = `ss-le-block-yellow-${uid}`
  const blue = `ss-le-block-blue-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 150" aria-hidden focusable="false">
      <defs>
        <linearGradient id={red} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff9d8a" />
          <stop offset="100%" stopColor="#f2634c" />
        </linearGradient>
        <linearGradient id={yellow} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe27a" />
          <stop offset="100%" stopColor="#f2b52e" />
        </linearGradient>
        <linearGradient id={blue} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8ec9f7" />
          <stop offset="100%" stopColor="#4f97dd" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="80" cy="138" rx="46" ry="8" fill="#3c5a2c" opacity="0.16" />}
      {/* 底层积木 */}
      <rect x="34" y="104" width="92" height="30" rx="8" fill={`url(#${red})`} />
      <rect x="34" y="104" width="92" height="10" rx="5" fill="#fff" opacity="0.22" />
      {/* 中层积木 */}
      <rect x="46" y="70" width="68" height="30" rx="8" fill={`url(#${yellow})`} />
      <rect x="46" y="70" width="68" height="10" rx="5" fill="#fff" opacity="0.25" />
      {/* 顶层积木 */}
      <rect x="58" y="36" width="44" height="30" rx="8" fill={`url(#${blue})`} />
      <rect x="58" y="36" width="44" height="10" rx="5" fill="#fff" opacity="0.25" />
      {detailed && (
        <g transform="translate(118 40)">
          <circle r="17" fill="#57a538" stroke="#f2ffda" strokeWidth="3.5" />
          <path d="M-8 1 L-2 7 L9 -5" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  )
}
