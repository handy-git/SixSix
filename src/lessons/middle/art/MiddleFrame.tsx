import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 「中」字意象：扁扁的门框，一竖从中间穿过去；地图预览、认字卡共用 */
export function MiddleFrame({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const box = `ss-middle-frame-box-${uid}`
  const bar = `ss-middle-frame-bar-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 130" aria-hidden focusable="false">
      <defs>
        <linearGradient id={box} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe1a8" />
          <stop offset="55%" stopColor="#f6b65c" />
          <stop offset="100%" stopColor="#e08a34" />
        </linearGradient>
        <linearGradient id={bar} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd98a" />
          <stop offset="100%" stopColor="#f09a35" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="80" cy="118" rx="46" ry="7" fill="#7a4a1c" opacity="0.16" />}
      {/* 门框：扁扁的圆角方框 */}
      <rect x="30" y="40" width="100" height="56" rx="16" fill={`url(#${box})`} />
      <rect x="30" y="40" width="100" height="56" rx="16" fill="none" stroke="#b96a24" strokeWidth="5" />
      {/* 框内一横 */}
      <rect x="42" y="63" width="76" height="9" rx="4.5" fill="#fff3d9" opacity="0.9" />
      {/* 中间一竖，穿出上下 */}
      <rect x="71" y="16" width="18" height="96" rx="9" fill={`url(#${bar})`} />
      <rect x="71" y="16" width="18" height="96" rx="9" fill="none" stroke="#b96a24" strokeWidth="4" />
      {detailed && (
        <>
          <path d="M124 18 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" fill="#ffe57d" opacity="0.95" />
          <circle cx="126" cy="60" r="5" fill="#fff" opacity="0.55" />
        </>
      )}
    </svg>
  )
}
