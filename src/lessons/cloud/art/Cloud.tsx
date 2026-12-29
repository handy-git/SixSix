import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 软软的白云插画：蓝天背景、一朵大白云和小云朵，地图预览、认字卡和练环节题面共用 */
export function Cloud({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const sky = `ss-cloud-panel-${uid}`
  const puff = `ss-cloud-puff-${uid}`
  const sun = `ss-cloud-sun-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 130" aria-hidden focusable="false">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9fdcff" />
          <stop offset="60%" stopColor="#6ec6f7" />
          <stop offset="100%" stopColor="#4fb0ec" />
        </linearGradient>
        <linearGradient id={puff} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e3f3ff" />
        </linearGradient>
        <radialGradient id={sun} cx="38%" cy="34%" r="70%">
          <stop offset="0%" stopColor="#fff3a6" />
          <stop offset="60%" stopColor="#ffd94d" />
          <stop offset="100%" stopColor="#ffb92e" />
        </radialGradient>
      </defs>
      <rect x="6" y="10" width="148" height="110" rx="26" fill={`url(#${sky})`} />
      {detailed && (
        <g>
          <circle cx="120" cy="36" r="15" fill={`url(#${sun})`} />
          <g stroke="#ffd94d" strokeWidth="2.6" strokeLinecap="round">
            <path d="M120 15 L120 10" />
            <path d="M120 57 L120 62" />
            <path d="M99 36 L94 36" />
            <path d="M141 36 L146 36" />
            <path d="M106 21 L102 17" />
            <path d="M134 21 L138 17" />
          </g>
        </g>
      )}
      <g fill={`url(#${puff})`}>
        <ellipse cx="52" cy="80" rx="30" ry="14" />
        <ellipse cx="36" cy="86" rx="17" ry="10" />
        <ellipse cx="68" cy="86" rx="18" ry="10" />
        <ellipse cx="52" cy="68" rx="18" ry="12" />
      </g>
      {detailed && (
        <g fill={`url(#${puff})`} opacity="0.92">
          <ellipse cx="112" cy="78" rx="18" ry="9" />
          <ellipse cx="102" cy="82" rx="11" ry="7" />
          <ellipse cx="122" cy="82" rx="11" ry="7" />
        </g>
      )}
    </svg>
  )
}
