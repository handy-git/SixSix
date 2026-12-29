import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 坐在长凳上的小白兔：长耳朵、粉脸蛋 */
export function SitRabbit({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-sit-rabbit-body-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="28%" r="88%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#f4eee4" />
          <stop offset="100%" stopColor="#ddcfba" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="50" cy="94" rx="26" ry="5" fill="#3c5a2c" opacity="0.16" />}
      {/* 耳朵 */}
      <path d="M38 30 C 32 12, 33 2, 41 0 C 48 6, 48 22, 46 30 Z" fill={`url(#${body})`} />
      <path d="M40 26 C 37 14, 38 6, 41 4 C 44 10, 44 20, 43 26 Z" fill="#f7b8c4" opacity="0.85" />
      <path d="M62 30 C 62 12, 68 2, 76 2 C 80 10, 74 24, 66 30 Z" fill={`url(#${body})`} />
      <path d="M64 26 C 65 14, 68 6, 72 5 C 73 11, 70 21, 66 26 Z" fill="#f7b8c4" opacity="0.85" />
      {/* 身体 */}
      <ellipse cx="50" cy="72" rx="22" ry="17" fill={`url(#${body})`} />
      {/* 头 */}
      <circle cx="50" cy="38" r="19" fill={`url(#${body})`} />
      {/* 眼睛 */}
      <circle cx="42" cy="36" r="5" fill="#fff" />
      <circle cx="41" cy="37" r="2.6" fill="#3a2c1e" />
      <circle cx="58" cy="36" r="5" fill="#fff" />
      <circle cx="57" cy="37" r="2.6" fill="#3a2c1e" />
      {/* 鼻子、嘴、脸蛋 */}
      <path d="M47 44 Q 50 46, 53 44" fill="none" stroke="#e8909f" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M46 49 Q 50 52, 54 49" fill="none" stroke="#5a4632" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="36" cy="44" rx="4" ry="3" fill="#f7b8c4" opacity="0.55" />
      <ellipse cx="64" cy="44" rx="4" ry="3" fill="#f7b8c4" opacity="0.55" />
      {/* 前爪 */}
      <ellipse cx="38" cy="70" rx="7" ry="5" fill={`url(#${body})`} />
      <ellipse cx="62" cy="70" rx="7" ry="5" fill={`url(#${body})`} />
    </svg>
  )
}
