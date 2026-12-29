import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 坐在长凳上的小黄鸡：圆滚滚、橙小嘴 */
export function SitChick({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-sit-chick-body-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="28%" r="88%">
          <stop offset="0%" stopColor="#ffe98a" />
          <stop offset="100%" stopColor="#f2c62f" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="50" cy="94" rx="24" ry="5" fill="#3c5a2c" opacity="0.16" />}
      {/* 身体 */}
      <circle cx="50" cy="66" r="22" fill={`url(#${body})`} />
      {/* 头顶呆毛 */}
      <path d="M46 18 C 44 10, 48 6, 50 4 C 52 8, 52 12, 50 16" fill="none" stroke="#f2c62f" strokeWidth="3" strokeLinecap="round" />
      {/* 眼睛 */}
      <circle cx="42" cy="34" r="5" fill="#fff" />
      <circle cx="41" cy="35" r="2.6" fill="#3a2c1e" />
      <circle cx="58" cy="34" r="5" fill="#fff" />
      <circle cx="57" cy="35" r="2.6" fill="#3a2c1e" />
      {/* 嘴 */}
      <path d="M50 40 L 43 44 L 50 48 L 57 44 Z" fill="#f28a2b" />
      {/* 小翅膀 */}
      <ellipse cx="30" cy="64" rx="7" ry="10" fill="#eab51f" />
      <ellipse cx="70" cy="64" rx="7" ry="10" fill="#eab51f" />
      {/* 脸蛋 */}
      <ellipse cx="36" cy="44" rx="4" ry="3" fill="#f7b8c4" opacity="0.55" />
      <ellipse cx="64" cy="44" rx="4" ry="3" fill="#f7b8c4" opacity="0.55" />
    </svg>
  )
}
