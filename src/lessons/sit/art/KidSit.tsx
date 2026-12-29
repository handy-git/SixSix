import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 坐在小木凳上的小娃娃：圆脸、扶着膝盖，适合地图预览和认字卡 */
export function KidSit({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const skin = `ss-sit-kid-skin-${uid}`
  const shirt = `ss-sit-kid-shirt-${uid}`
  const pants = `ss-sit-kid-pants-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 150" aria-hidden focusable="false">
      <defs>
        <linearGradient id={skin} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe2bd" />
          <stop offset="100%" stopColor="#ffc998" />
        </linearGradient>
        <linearGradient id={shirt} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8ed14e" />
          <stop offset="100%" stopColor="#57a538" />
        </linearGradient>
        <linearGradient id={pants} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6aa9e8" />
          <stop offset="100%" stopColor="#3f7fc4" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="80" cy="142" rx="46" ry="7" fill="#3c5a2c" opacity="0.16" />}

      {/* 小木凳 */}
      <g>
        <rect x="46" y="104" width="68" height="14" rx="6" fill="#c9822f" stroke="#a8651f" strokeWidth="3" />
        <rect x="52" y="118" width="10" height="24" rx="4" fill="#b9742a" />
        <rect x="98" y="118" width="10" height="24" rx="4" fill="#b9742a" />
      </g>

      {/* 坐下的双腿 */}
      <path d="M62 96 C 56 108, 56 118, 62 126 L 74 126 C 78 118, 78 108, 76 98 Z" fill={`url(#${pants})`} />
      <path d="M86 98 C 84 108, 84 118, 88 126 L 100 126 C 106 118, 106 108, 100 96 Z" fill={`url(#${pants})`} />
      <ellipse cx="66" cy="128" rx="12" ry="7" fill="#7a4518" />
      <ellipse cx="94" cy="128" rx="12" ry="7" fill="#7a4518" />

      {/* 身体与上衣 */}
      <path d="M58 70 C 58 60, 68 54, 80 54 C 92 54, 102 60, 102 70 L 100 102 L 60 102 Z" fill={`url(#${shirt})`} />
      {/* 胳膊扶在腿上 */}
      <path d="M60 72 C 52 80, 52 90, 58 96" fill="none" stroke={`url(#${shirt})`} strokeWidth="12" strokeLinecap="round" />
      <path d="M100 72 C 108 80, 108 90, 102 96" fill="none" stroke={`url(#${shirt})`} strokeWidth="12" strokeLinecap="round" />
      <circle cx="58" cy="96" r="7" fill={`url(#${skin})`} />
      <circle cx="102" cy="96" r="7" fill={`url(#${skin})`} />

      {/* 头 */}
      <circle cx="80" cy="40" r="30" fill={`url(#${skin})`} />
      {/* 头发 */}
      <path d="M52 36 C 54 16, 70 8, 80 8 C 92 8, 106 18, 108 36 C 100 26, 92 24, 80 24 C 68 24, 58 26, 52 36 Z" fill="#6b4326" />
      {/* 眼睛 */}
      <circle cx="68" cy="40" r="7" fill="#fff" />
      <circle cx="66.5" cy="41" r="3.6" fill="#3a2c1e" />
      <circle cx="65.2" cy="39.4" r="1.4" fill="#fff" />
      <circle cx="92" cy="40" r="7" fill="#fff" />
      <circle cx="90.5" cy="41" r="3.6" fill="#3a2c1e" />
      <circle cx="89.2" cy="39.4" r="1.4" fill="#fff" />
      {/* 鼻子、嘴、脸蛋 */}
      <path d="M74 50 Q 80 55, 86 50" fill="none" stroke="#d9796b" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="60" cy="48" rx="6" ry="4" fill="#f7b8c4" opacity="0.6" />
      <ellipse cx="100" cy="48" rx="6" ry="4" fill="#f7b8c4" opacity="0.6" />
    </svg>
  )
}
