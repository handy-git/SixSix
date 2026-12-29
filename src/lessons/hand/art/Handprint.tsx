import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 彩色小手印：手掌加五根小手指，地图预览、玩环节和练环节题面共用 */
export function Handprint({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const palm = `ss-hand-print-palm-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 112" aria-hidden focusable="false">
      <defs>
        <radialGradient id={palm} cx="38%" cy="28%" r="84%">
          <stop offset="0%" stopColor="#ffd29a" />
          <stop offset="55%" stopColor="#ff9d76" />
          <stop offset="100%" stopColor="#f0715a" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="50" cy="100" rx="28" ry="6" fill="#2c2a26" opacity="0.18" />}
      {/* 五根手指 */}
      <ellipse cx="30" cy="30" rx="8" ry="17" transform="rotate(-10 30 30)" fill={`url(#${palm})`} />
      <ellipse cx="44" cy="23" rx="8" ry="20" fill={`url(#${palm})`} />
      <ellipse cx="58" cy="25" rx="8" ry="18" fill={`url(#${palm})`} />
      <ellipse cx="70" cy="34" rx="7" ry="13" transform="rotate(14 70 34)" fill={`url(#${palm})`} />
      <ellipse cx="21" cy="60" rx="8" ry="15" transform="rotate(-38 21 60)" fill={`url(#${palm})`} />
      {/* 手掌 */}
      <path
        d="M24 52 C 18 62, 20 80, 32 88 C 42 95, 60 95, 70 86 C 80 77, 80 60, 72 52 C 64 44, 32 44, 24 52 Z"
        fill={`url(#${palm})`}
      />
      {detailed && (
        <>
          <path d="M38 60 C 40 66, 40 72, 38 78" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
          <path d="M52 58 C 54 66, 54 72, 52 80" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
          <path d="M64 60 C 65 66, 64 72, 61 77" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
        </>
      )}
    </svg>
  )
}
