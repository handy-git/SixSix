import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 坐在长凳上的小圆熊：棕色绒毛、圆耳朵 */
export function SitBear({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const fur = `ss-sit-bear-fur-${uid}`
  const muzzle = `ss-sit-bear-muzzle-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden focusable="false">
      <defs>
        <radialGradient id={fur} cx="38%" cy="28%" r="88%">
          <stop offset="0%" stopColor="#c98a52" />
          <stop offset="100%" stopColor="#9a6230" />
        </radialGradient>
        <radialGradient id={muzzle} cx="50%" cy="40%" r="80%">
          <stop offset="0%" stopColor="#ffe6c4" />
          <stop offset="100%" stopColor="#f2c998" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="50" cy="94" rx="26" ry="5" fill="#3c5a2c" opacity="0.16" />}
      {/* 耳朵 */}
      <circle cx="34" cy="22" r="8" fill={`url(#${fur})`} />
      <circle cx="66" cy="22" r="8" fill={`url(#${fur})`} />
      <circle cx="34" cy="22" r="3.5" fill="#f2c998" />
      <circle cx="66" cy="22" r="3.5" fill="#f2c998" />
      {/* 身体 */}
      <circle cx="50" cy="70" r="23" fill={`url(#${fur})`} />
      {/* 头 */}
      <circle cx="50" cy="38" r="20" fill={`url(#${fur})`} />
      {/* 眼睛 */}
      <circle cx="42" cy="36" r="5" fill="#fff" />
      <circle cx="41" cy="37" r="2.6" fill="#3a2c1e" />
      <circle cx="58" cy="36" r="5" fill="#fff" />
      <circle cx="57" cy="37" r="2.6" fill="#3a2c1e" />
      {/* 口鼻 */}
      <ellipse cx="50" cy="46" rx="10" ry="7" fill={`url(#${muzzle})`} />
      <ellipse cx="50" cy="42" rx="3.4" ry="2.6" fill="#3a2c1e" />
      <path d="M50 45 Q 50 49, 46 50 M50 45 Q 50 49, 54 50" fill="none" stroke="#3a2c1e" strokeWidth="2" strokeLinecap="round" />
      {/* 前爪 */}
      <ellipse cx="36" cy="70" rx="8" ry="6" fill={`url(#${fur})`} />
      <ellipse cx="64" cy="70" rx="8" ry="6" fill={`url(#${fur})`} />
    </svg>
  )
}
