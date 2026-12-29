import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 公园小秋千：地图预览、认字卡和练环节题面共用 */
export function SwingSet({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const post = `ss-thousand-post-${uid}`
  const seat = `ss-thousand-seat-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 200 170" aria-hidden focusable="false">
      <defs>
        <linearGradient id={post} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c98a4f" />
          <stop offset="100%" stopColor="#9a5f2e" />
        </linearGradient>
        <linearGradient id={seat} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8a863" />
          <stop offset="100%" stopColor="#c97e3d" />
        </linearGradient>
      </defs>
      {/* 地面影子 */}
      <ellipse cx="100" cy="158" rx="72" ry="10" fill="#1e3a14" opacity="0.16" />

      {/* A 字架两根立柱 */}
      <path d="M34 156 L72 26 L82 30 L48 158 Z" fill={`url(#${post})`} />
      <path d="M166 156 L128 26 L118 30 L152 158 Z" fill={`url(#${post})`} />
      {/* 顶部横梁 */}
      <rect x="62" y="20" width="76" height="12" rx="6" fill="#b5723a" />
      <rect x="62" y="20" width="76" height="5" rx="2.5" fill="#d99a5c" opacity="0.8" />

      {/* 秋千绳 */}
      <path d="M86 32 L82 110" stroke="#8a5a30" strokeWidth="5" strokeLinecap="round" />
      <path d="M114 32 L118 110" stroke="#8a5a30" strokeWidth="5" strokeLinecap="round" />

      {/* 木板座面 */}
      <rect x="62" y="108" width="76" height="15" rx="7" fill={`url(#${seat})`} />
      <rect x="62" y="108" width="76" height="5" rx="2.5" fill="#f2bd80" opacity="0.7" />

      {detailed && (
        <>
          {/* 装饰小花 */}
          <g>
            <circle cx="30" cy="132" r="5" fill="#ffd6e2" />
            <circle cx="30" cy="132" r="2.4" fill="#ff9a3d" />
            <circle cx="172" cy="136" r="5" fill="#fff6b0" />
            <circle cx="172" cy="136" r="2.4" fill="#ffb52e" />
          </g>
          {/* 横梁上的小彩旗 */}
          <path d="M100 20 L100 12" stroke="#8a5a30" strokeWidth="3" strokeLinecap="round" />
          <path d="M100 12 L114 16 L100 21 Z" fill="#f0644f" />
        </>
      )}
    </svg>
  )
}
