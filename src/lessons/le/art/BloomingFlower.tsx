import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 开好了的小花：笑脸花瓣、绿茎叶，右下角带“完成”对勾徽章；地图预览、认字卡和练环节题面共用 */
export function BloomingFlower({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const petal = `ss-le-flower-petal-${uid}`
  const center = `ss-le-flower-center-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 150" aria-hidden focusable="false">
      <defs>
        <radialGradient id={petal} cx="40%" cy="30%" r="85%">
          <stop offset="0%" stopColor="#ffe3f0" />
          <stop offset="55%" stopColor="#ff9fc6" />
          <stop offset="100%" stopColor="#f273a8" />
        </radialGradient>
        <radialGradient id={center} cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#fff3a8" />
          <stop offset="60%" stopColor="#ffd65a" />
          <stop offset="100%" stopColor="#f2a92e" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="80" cy="140" rx="38" ry="7" fill="#3c5a2c" opacity="0.16" />}
      {/* 花茎与叶子 */}
      <path d="M80 84 L80 134" stroke="#4ea239" strokeWidth="7" strokeLinecap="round" />
      <path d="M78 112 C 60 108, 52 96, 50 88 C 64 88, 76 96, 80 106 Z" fill="#63b84a" />
      <path d="M82 120 C 100 116, 108 104, 110 96 C 96 96, 84 104, 80 114 Z" fill="#57a538" />
      {/* 花瓣 */}
      <g fill={`url(#${petal})`}>
        <ellipse cx="80" cy="30" rx="15" ry="22" />
        <ellipse cx="112" cy="46" rx="15" ry="22" transform="rotate(55 112 46)" />
        <ellipse cx="116" cy="80" rx="15" ry="22" transform="rotate(110 116 80)" />
        <ellipse cx="80" cy="94" rx="15" ry="22" />
        <ellipse cx="44" cy="80" rx="15" ry="22" transform="rotate(-110 44 80)" />
        <ellipse cx="48" cy="46" rx="15" ry="22" transform="rotate(-55 48 46)" />
      </g>
      {/* 花心笑脸 */}
      <circle cx="80" cy="62" r="26" fill={`url(#${center})`} />
      {detailed && (
        <>
          <circle cx="71" cy="59" r="4" fill="#5a3616" />
          <circle cx="89" cy="59" r="4" fill="#5a3616" />
          <circle cx="72.5" cy="57.5" r="1.4" fill="#fff" />
          <circle cx="90.5" cy="57.5" r="1.4" fill="#fff" />
          <path d="M71 70 Q 80 78 89 70" fill="none" stroke="#5a3616" strokeWidth="3" strokeLinecap="round" />
          <circle cx="64" cy="66" r="3.5" fill="#ff9d76" opacity="0.6" />
          <circle cx="96" cy="66" r="3.5" fill="#ff9d76" opacity="0.6" />
        </>
      )}
      {/* 完成对勾徽章 */}
      {detailed && (
        <g transform="translate(118 108)">
          <circle r="19" fill="#57a538" stroke="#f2ffda" strokeWidth="3.5" />
          <path d="M-9 1 L-2 8 L10 -6" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  )
}
