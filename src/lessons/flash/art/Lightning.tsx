import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 金黄色小闪电插画：地图预览、认字卡和练环节题面共用；detailed 控制光晕与小星点细节 */
export function Lightning({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const core = `ss-flash-core-${uid}`
  const glow = `ss-flash-glow-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 150" aria-hidden focusable="false">
      <defs>
        <linearGradient id={core} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff39a" />
          <stop offset="55%" stopColor="#ffd23d" />
          <stop offset="100%" stopColor="#f5a51f" />
        </linearGradient>
        <radialGradient id={glow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff1a8" opacity="0.85" />
          <stop offset="100%" stopColor="#fff1a8" opacity="0" />
        </radialGradient>
      </defs>
      {detailed && <circle cx="60" cy="76" r="62" fill={`url(#${glow})`} />}
      <path
        d="M 68 10 L 30 74 L 52 74 L 40 138 L 92 62 L 64 62 Z"
        fill={`url(#${core})`}
        stroke="#d98a12"
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {detailed && (
        <>
          <path d="M 58 34 L 46 58 L 60 56" fill="none" stroke="#fff7cf" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="20" cy="30" r="3" fill="#ffe98a" opacity="0.9" />
          <circle cx="100" cy="112" r="2.6" fill="#ffe98a" opacity="0.8" />
        </>
      )}
    </svg>
  )
}
