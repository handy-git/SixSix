import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 草地上的一小堆石子：练环节看图题面 */
export function RockPile({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const rockA = `ss-stone-pile-a-${uid}`
  const rockB = `ss-stone-pile-b-${uid}`
  const rockC = `ss-stone-pile-c-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 170 112" aria-hidden focusable="false">
      <defs>
        <radialGradient id={rockA} cx="34%" cy="26%" r="82%">
          <stop offset="0%" stopColor="#e7e2d8" />
          <stop offset="45%" stopColor="#aaa397" />
          <stop offset="100%" stopColor="#6b6459" />
        </radialGradient>
        <radialGradient id={rockB} cx="36%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#ddd6c8" />
          <stop offset="45%" stopColor="#9d917f" />
          <stop offset="100%" stopColor="#5f5546" />
        </radialGradient>
        <radialGradient id={rockC} cx="34%" cy="26%" r="82%">
          <stop offset="0%" stopColor="#efe9dd" />
          <stop offset="45%" stopColor="#b6ad9d" />
          <stop offset="100%" stopColor="#746b5b" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="86" cy="100" rx="66" ry="8" fill="#2c271f" opacity="0.2" />}
      <path
        d="M20 78 C 14 62, 26 44, 46 38 C 66 32, 88 40, 94 58 C 100 74, 88 90, 66 92 C 44 94, 24 90, 20 78 Z"
        fill={`url(#${rockA})`}
      />
      <path
        d="M92 80 C 88 64, 102 46, 122 42 C 142 38, 158 50, 160 68 C 162 84, 146 94, 124 94 C 106 94, 94 90, 92 80 Z"
        fill={`url(#${rockB})`}
      />
      <path
        d="M58 52 C 54 36, 66 18, 84 14 C 102 10, 120 22, 122 40 C 124 56, 110 66, 90 66 C 72 66, 60 62, 58 52 Z"
        fill={`url(#${rockC})`}
      />
      <path d="M38 50 C 46 42, 58 38, 68 40" stroke="#f4f1ea" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.65" />
      <path d="M74 26 C 82 20, 92 18, 100 22" stroke="#f4f1ea" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.6" />
      <ellipse cx="50" cy="58" rx="7" ry="4" fill="#fff" opacity="0.3" />
    </svg>
  )
}
