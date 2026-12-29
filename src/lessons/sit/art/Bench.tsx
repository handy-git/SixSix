import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 带软垫的长木凳：三位小动物并排坐的位置 */
export function Bench({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const wood = `ss-sit-bench-wood-${uid}`
  const cushion = `ss-sit-bench-cushion-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 240 120" aria-hidden focusable="false">
      <defs>
        <linearGradient id={wood} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d98f3a" />
          <stop offset="100%" stopColor="#b96f24" />
        </linearGradient>
        <linearGradient id={cushion} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffb44a" />
          <stop offset="100%" stopColor="#f28a2b" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="120" cy="112" rx="96" ry="9" fill="#3c5a2c" opacity="0.16" />}
      {/* 凳腿 */}
      <rect x="34" y="52" width="14" height="56" rx="5" fill="#a8651f" />
      <rect x="192" y="52" width="14" height="56" rx="5" fill="#a8651f" />
      {/* 凳板 */}
      <rect x="18" y="40" width="204" height="18" rx="8" fill={`url(#${wood})`} stroke="#8f5418" strokeWidth="3" />
      {/* 软垫 */}
      <rect x="26" y="18" width="188" height="24" rx="11" fill={`url(#${cushion})`} stroke="#d96f1f" strokeWidth="3" />
      <path d="M40 30 L200 30" stroke="#ffe0a8" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
    </svg>
  )
}
