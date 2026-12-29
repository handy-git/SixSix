import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 中午十二点的挂钟插画：地图预览、认字卡和练环节题面共用；detailed 控制刻度与细节 */
export function Clock({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const rim = `ss-noon-clock-rim-${uid}`
  const face = `ss-noon-clock-face-${uid}`
  const ticks = Array.from({ length: 12 }, (_, i) => i)
  return (
    <svg className={className} style={style} viewBox="0 0 160 160" aria-hidden focusable="false">
      <defs>
        <radialGradient id={face} cx="42%" cy="36%" r="75%">
          <stop offset="0%" stopColor="#fffdf6" />
          <stop offset="100%" stopColor="#ffeecf" />
        </radialGradient>
        <linearGradient id={rim} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c98a4b" />
          <stop offset="100%" stopColor="#9a5f28" />
        </linearGradient>
      </defs>
      {/* 顶部挂环 */}
      <rect x="70" y="6" width="20" height="12" rx="6" fill={`url(#${rim})`} />
      <circle cx="80" cy="84" r="70" fill={`url(#${rim})`} />
      <circle cx="80" cy="84" r="56" fill={`url(#${face})`} />
      {detailed &&
        ticks.map((i) => {
          const angle = (i * 30 * Math.PI) / 180
          const long = i % 3 === 0
          const r1 = 48
          const r2 = long ? 40 : 44
          return (
            <line
              key={i}
              x1={80 + r1 * Math.sin(angle)}
              y1={84 - r1 * Math.cos(angle)}
              x2={80 + r2 * Math.sin(angle)}
              y2={84 - r2 * Math.cos(angle)}
              stroke="#b97a3c"
              strokeWidth={long ? 5 : 3}
              strokeLinecap="round"
            />
          )
        })}
      {/* 两根指针都指向正上方十二点 */}
      <line x1="80" y1="84" x2="80" y2="54" stroke="#7a4a1e" strokeWidth="7" strokeLinecap="round" />
      <line x1="80" y1="84" x2="80" y2="44" stroke="#c9622f" strokeWidth="5" strokeLinecap="round" />
      <circle cx="80" cy="84" r="7" fill="#9a5f28" />
      <circle cx="80" cy="84" r="3" fill="#fff3d6" />
    </svg>
  )
}
