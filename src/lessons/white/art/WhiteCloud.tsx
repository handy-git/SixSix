import type { LessonArtProps } from '@/lessons/types'

/** 白白的云朵插画：地图预览、认字卡和练环节题面共用 */
export function WhiteCloud({ className, style, detailed = true }: LessonArtProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 160 104" aria-hidden focusable="false">
      {detailed && <ellipse cx="80" cy="96" rx="54" ry="6" fill="#3d6f9e" opacity="0.18" />}
      <path
        d="M 40 82 C 24 82 14 71 17 58 C 19 46 30 39 42 40 C 46 24 61 14 77 18 C 88 21 95 31 96 42 C 107 33 121 34 129 43 C 137 51 137 64 129 72 C 122 80 112 82 100 82 Z"
        fill="#ffffff"
      />
      <path
        d="M 40 82 C 24 82 14 71 17 58 C 19 46 30 39 42 40 C 46 24 61 14 77 18 C 88 21 95 31 96 42 C 107 33 121 34 129 43 C 137 51 137 64 129 72 C 122 80 112 82 100 82 Z"
        fill="none"
        stroke="#cfe3f2"
        strokeWidth="3"
        strokeLinejoin="round"
        opacity="0.9"
      />
      <ellipse cx="62" cy="58" rx="17" ry="10" fill="#f2f8fd" opacity="0.9" />
      {detailed && (
        <>
          <circle cx="66" cy="60" r="2.6" fill="#5a7186" />
          <circle cx="86" cy="60" r="2.6" fill="#5a7186" />
          <path d="M 70 67 Q 76 72 82 67" fill="none" stroke="#5a7186" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="52" cy="66" rx="5" ry="3" fill="#ffc9c0" opacity="0.7" />
          <ellipse cx="98" cy="66" rx="5" ry="3" fill="#ffc9c0" opacity="0.7" />
        </>
      )}
    </svg>
  )
}
