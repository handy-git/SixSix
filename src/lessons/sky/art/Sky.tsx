import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 蓝天插画：暖暖的太阳、白白的云朵和一只小风筝，地图预览、认字卡和练环节题面共用 */
export function Sky({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const sky = `ss-sky-panel-${uid}`
  const cloud = `ss-sky-cloud-${uid}`
  const sun = `ss-sky-sun-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 130" aria-hidden focusable="false">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9fdcff" />
          <stop offset="60%" stopColor="#6ec6f7" />
          <stop offset="100%" stopColor="#4fb0ec" />
        </linearGradient>
        <linearGradient id={cloud} x1="0" y1="0" x2="0" y2="1">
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
          <circle cx="118" cy="38" r="17" fill={`url(#${sun})`} />
          <g stroke="#ffd94d" strokeWidth="3" strokeLinecap="round">
            <path d="M118 14 L118 8" />
            <path d="M118 62 L118 68" />
            <path d="M94 38 L88 38" />
            <path d="M142 38 L148 38" />
            <path d="M101 21 L97 17" />
            <path d="M135 21 L139 17" />
            <path d="M101 55 L97 59" />
            <path d="M135 55 L139 59" />
          </g>
        </g>
      )}
      <g fill={`url(#${cloud})`}>
        <ellipse cx="48" cy="66" rx="24" ry="11" />
        <ellipse cx="34" cy="72" rx="14" ry="8" />
        <ellipse cx="62" cy="72" rx="15" ry="8" />
      </g>
      {detailed && (
        <g>
          <path d="M108 84 Q 100 96 92 104" fill="none" stroke="#7a5a3a" strokeWidth="2" strokeLinecap="round" />
          <path d="M104 70 L116 80 L106 92 L94 82 Z" fill="#ff8a5c" stroke="#e05a34" strokeWidth="2" strokeLinejoin="round" />
          <path d="M104 70 L106 92 M116 80 L94 82" stroke="#ffe9d6" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M92 104 Q 88 110 92 114" fill="none" stroke="#ff8a5c" strokeWidth="2" strokeLinecap="round" />
          <circle cx="92" cy="114" r="3" fill="#ffd94d" />
        </g>
      )}
    </svg>
  )
}
