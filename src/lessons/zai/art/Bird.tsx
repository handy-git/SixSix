import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 小黄鸟：圆滚滚身子，张开小翅膀，适合玩环节和题面装饰 */
export function Bird({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-zai-bird-body-${uid}`
  const wing = `ss-zai-bird-wing-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 150 130" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="28%" r="88%">
          <stop offset="0%" stopColor="#ffe98a" />
          <stop offset="55%" stopColor="#f7c948" />
          <stop offset="100%" stopColor="#e89f2a" />
        </radialGradient>
        <linearGradient id={wing} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6a83a" />
          <stop offset="100%" stopColor="#d97f1c" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="75" cy="118" rx="34" ry="6" fill="#3c5a2c" opacity="0.16" />}
      {/* 尾巴 */}
      <path d="M28 78 L 6 66 L 12 86 L 4 96 L 32 96 Z" fill={`url(#${wing})`} />
      {/* 身子 */}
      <ellipse cx="78" cy="72" rx="44" ry="38" fill={`url(#${body})`} />
      {/* 翅膀 */}
      <path d="M70 66 C 52 60, 40 70, 42 86 C 54 94, 70 92, 80 82 Z" fill={`url(#${wing})`} />
      {/* 眼睛 */}
      <circle cx="88" cy="62" r="9" fill="#fff" />
      <circle cx="86" cy="63" r="4.5" fill="#3a2c1e" />
      <circle cx="84.5" cy="60.5" r="1.8" fill="#fff" />
      {/* 喙 */}
      <path d="M112 70 L 128 76 L 112 82 Z" fill="#e8732f" />
      {/* 头顶小羽 */}
      <path d="M78 34 C 76 24, 82 18, 90 16" stroke="#d97f1c" strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* 脚 */}
      {detailed && (
        <g stroke="#b8621f" strokeWidth="4" strokeLinecap="round">
          <path d="M66 106 L 66 114" />
          <path d="M88 106 L 88 114" />
        </g>
      )}
    </svg>
  )
}
