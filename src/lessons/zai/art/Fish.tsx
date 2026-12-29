import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 小橘鱼：弯弯身子和尾巴，带泡泡，适合池塘场景与题面装饰 */
export function Fish({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-zai-fish-body-${uid}`
  const tail = `ss-zai-fish-tail-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 150 110" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="30%" r="88%">
          <stop offset="0%" stopColor="#ffd98a" />
          <stop offset="55%" stopColor="#f6a83a" />
          <stop offset="100%" stopColor="#e07f24" />
        </radialGradient>
        <linearGradient id={tail} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f08b2c" />
          <stop offset="100%" stopColor="#d96f18" />
        </linearGradient>
      </defs>
      {detailed && (
        <g fill="#e9fbff" opacity="0.85">
          <circle cx="124" cy="34" r="5" />
          <circle cx="134" cy="22" r="3.5" />
          <circle cx="118" cy="20" r="3" />
        </g>
      )}
      {/* 尾巴 */}
      <path d="M34 55 L 6 34 L 14 55 L 6 76 Z" fill={`url(#${tail})`} />
      {/* 身子 */}
      <ellipse cx="78" cy="56" rx="46" ry="32" fill={`url(#${body})`} />
      {/* 鳍 */}
      <path d="M72 30 C 80 20, 92 22, 96 30 Z" fill={`url(#${tail})`} />
      {/* 眼睛 */}
      <circle cx="96" cy="50" r="9" fill="#fff" />
      <circle cx="94" cy="51" r="4.5" fill="#3a2c1e" />
      <circle cx="92.5" cy="48.5" r="1.8" fill="#fff" />
      {/* 腮线与嘴 */}
      <path d="M116 56 Q 122 60, 116 64" fill="none" stroke="#d96f18" strokeWidth="3" strokeLinecap="round" />
      <path d="M58 48 C 54 56, 54 64, 58 70" fill="none" stroke="#e07f24" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    </svg>
  )
}
