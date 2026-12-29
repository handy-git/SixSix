import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 小白兔：坐在草地上，长耳朵、粉脸蛋，适合地图预览、认字卡和玩环节 */
export function Rabbit({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-zai-rabbit-body-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 150" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="28%" r="88%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#f4eee4" />
          <stop offset="100%" stopColor="#ddcfba" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="80" cy="140" rx="40" ry="7" fill="#3c5a2c" opacity="0.16" />}
      {/* 耳朵 */}
      <path d="M62 44 C 52 18, 52 4, 62 0 C 72 6, 74 26, 72 44 Z" fill={`url(#${body})`} />
      <path d="M64 38 C 59 20, 59 10, 62 6 C 67 12, 68 26, 67 38 Z" fill="#f7b8c4" opacity="0.85" />
      <path d="M96 44 C 94 18, 100 4, 110 2 C 116 12, 110 32, 102 44 Z" fill={`url(#${body})`} />
      <path d="M98 38 C 97 20, 101 10, 106 8 C 108 16, 104 30, 101 38 Z" fill="#f7b8c4" opacity="0.85" />
      {/* 身体 */}
      <ellipse cx="80" cy="112" rx="42" ry="32" fill={`url(#${body})`} />
      <ellipse cx="72" cy="120" rx="28" ry="18" fill="#efe5d4" opacity="0.7" />
      {/* 头 */}
      <circle cx="80" cy="66" r="34" fill={`url(#${body})`} />
      {/* 眼睛 */}
      <circle cx="66" cy="64" r="8" fill="#fff" />
      <circle cx="64" cy="65" r="4" fill="#3a2c1e" />
      <circle cx="62.5" cy="62.5" r="1.6" fill="#fff" />
      <circle cx="94" cy="64" r="8" fill="#fff" />
      <circle cx="92" cy="65" r="4" fill="#3a2c1e" />
      <circle cx="90.5" cy="62.5" r="1.6" fill="#fff" />
      {/* 鼻子、嘴、脸蛋 */}
      <path d="M76 74 Q 80 77, 84 74" fill="none" stroke="#e8909f" strokeWidth="3" strokeLinecap="round" />
      <path d="M80 76 L 80 80" stroke="#5a4632" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M73 82 Q 80 88, 87 82" fill="none" stroke="#5a4632" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="58" cy="74" rx="6" ry="4" fill="#f7b8c4" opacity="0.55" />
      <ellipse cx="102" cy="74" rx="6" ry="4" fill="#f7b8c4" opacity="0.55" />
      {/* 前爪 */}
      <ellipse cx="62" cy="108" rx="12" ry="8" fill={`url(#${body})`} />
      <ellipse cx="98" cy="108" rx="12" ry="8" fill={`url(#${body})`} />
    </svg>
  )
}
