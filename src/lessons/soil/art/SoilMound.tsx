import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 小土堆插画：泥土堆上长出小花，地图预览、认字卡和练环节题面共用 */
export function SoilMound({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const soil = `ss-soil-mound-soil-${uid}`
  const soilDark = `ss-soil-mound-dark-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 130" aria-hidden focusable="false">
      <defs>
        <linearGradient id={soil} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b57a45" />
          <stop offset="55%" stopColor="#8f5a2b" />
          <stop offset="100%" stopColor="#6c3f1b" />
        </linearGradient>
        <linearGradient id={soilDark} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7a4a20" />
          <stop offset="100%" stopColor="#563013" />
        </linearGradient>
      </defs>
      {detailed && (
        <>
          <circle cx="126" cy="26" r="17" fill="#ffe57d" opacity="0.95" />
          <circle cx="126" cy="26" r="25" fill="#fff0a8" opacity="0.35" />
          <g fill="#ffffff" opacity="0.9">
            <ellipse cx="36" cy="28" rx="18" ry="8" />
            <ellipse cx="25" cy="32" rx="12" ry="6" />
            <ellipse cx="48" cy="32" rx="12" ry="6" />
          </g>
        </>
      )}
      {/* 泥土堆 */}
      <ellipse cx="80" cy="116" rx="62" ry="10" fill="#2c1c0d" opacity="0.22" />
      <path d="M18 116 C 30 88, 52 74, 80 74 C 108 74, 130 88, 142 116 Z" fill={`url(#${soil})`} />
      <path d="M18 116 C 30 100, 54 92, 80 92 C 106 92, 130 100, 142 116 Z" fill={`url(#${soilDark})`} opacity="0.5" />
      {/* 土块颗粒 */}
      <circle cx="52" cy="104" r="4" fill="#5d3616" opacity="0.55" />
      <circle cx="78" cy="110" r="3.5" fill="#5d3616" opacity="0.5" />
      <circle cx="104" cy="102" r="4" fill="#5d3616" opacity="0.55" />
      {/* 花茎 */}
      <path d="M80 76 C 80 62, 80 52, 80 44" stroke="#5ca843" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M80 60 C 68 56, 60 58, 54 66 C 64 68, 74 66, 80 60 Z" fill="#6fb84a" />
      <path d="M80 56 C 92 52, 100 54, 106 62 C 96 64, 86 62, 80 56 Z" fill="#7cc456" />
      {/* 小花 */}
      <g transform="translate(80 34)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="0" cy="-10" rx="7" ry="10" fill="#ffd6e2" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="6.5" fill="#ffb52e" />
        <circle cx="-2" cy="-2" r="2" fill="#fff" opacity="0.6" />
      </g>
    </svg>
  )
}
