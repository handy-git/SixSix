import type { LessonArtProps } from '@/lessons/types'

/** 夜空中软软的小云团：玩环节拨开它，练环节配图共用 */
export function CloudPuff({ className, style, detailed = true }: LessonArtProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 160 100" aria-hidden focusable="false">
      {detailed && <ellipse cx="80" cy="92" rx="52" ry="6" fill="#141233" opacity="0.22" />}
      <path
        d="M 42 78 C 26 78 16 68 18 56 C 20 45 30 38 41 39 C 45 24 59 14 74 18 C 85 21 92 30 94 40 C 104 31 118 32 126 41 C 134 49 134 61 127 69 C 121 76 112 78 102 78 Z"
        fill="#f3eefc"
      />
      <path
        d="M 42 78 C 26 78 16 68 18 56 C 20 45 30 38 41 39 C 45 24 59 14 74 18 C 85 21 92 30 94 40 C 104 31 118 32 126 41 C 134 49 134 61 127 69 C 121 76 112 78 102 78 Z"
        fill="none"
        stroke="#d9cdf0"
        strokeWidth="3"
        strokeLinejoin="round"
        opacity="0.8"
      />
      <ellipse cx="62" cy="56" rx="16" ry="10" fill="#ffffff" opacity="0.55" />
    </svg>
  )
}
