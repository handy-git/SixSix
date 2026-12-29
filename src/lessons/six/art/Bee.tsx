import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 圆圆的小蜜蜂插画：地图预览、认字卡和练环节题面共用；detailed 控制笑脸与翅膀细节 */
export function Bee({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-six-bee-body-${uid}`
  const wing = `ss-six-bee-wing-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 150" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="30%" r="82%">
          <stop offset="0%" stopColor="#ffe98a" />
          <stop offset="55%" stopColor="#ffc93d" />
          <stop offset="100%" stopColor="#e8921f" />
        </radialGradient>
        <linearGradient id={wing} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#dbeef5" stopOpacity="0.72" />
        </linearGradient>
      </defs>
      {detailed && (
        <>
          <ellipse cx="58" cy="42" rx="24" ry="18" fill={`url(#${wing})`} transform="rotate(-24 58 42)" />
          <ellipse cx="102" cy="42" rx="24" ry="18" fill={`url(#${wing})`} transform="rotate(24 102 42)" />
        </>
      )}
      <ellipse cx="80" cy="86" rx="44" ry="38" fill={`url(#${body})`} />
      <path d="M62 52 Q 56 86 62 120 L 74 122 Q 68 86 74 52 Z" fill="#7a4410" opacity="0.9" />
      <path d="M92 52 Q 86 86 92 122 L 104 119 Q 98 86 104 55 Z" fill="#7a4410" opacity="0.9" />
      {detailed && (
        <>
          <path d="M66 50 Q 62 34 54 28" fill="none" stroke="#7a4410" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M94 50 Q 98 34 106 28" fill="none" stroke="#7a4410" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="53" cy="27" r="4" fill="#7a4410" />
          <circle cx="107" cy="27" r="4" fill="#7a4410" />
          <circle cx="66" cy="82" r="4.5" fill="#5a3616" />
          <circle cx="94" cy="82" r="4.5" fill="#5a3616" />
          <circle cx="67.5" cy="80.5" r="1.5" fill="#fff" />
          <circle cx="95.5" cy="80.5" r="1.5" fill="#fff" />
          <path d="M70 94 Q 80 102 90 94" fill="none" stroke="#5a3616" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="58" cy="90" r="4" fill="#ff9d76" opacity="0.55" />
          <circle cx="102" cy="90" r="4" fill="#ff9d76" opacity="0.55" />
        </>
      )}
    </svg>
  )
}
