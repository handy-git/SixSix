import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 林间小橙鸟：圆滚滚身体、奶油肚皮、黄色小嘴和小脚，侧身朝右；detailed 控制笑脸与投影细节 */
export function Bird({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-bird-body-${uid}`
  const belly = `ss-bird-belly-${uid}`
  const wing = `ss-bird-wing-${uid}`
  const beak = `ss-bird-beak-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 200 184" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="36%" cy="28%" r="86%">
          <stop offset="0%" stopColor="#ffc07a" />
          <stop offset="50%" stopColor="#f2923a" />
          <stop offset="100%" stopColor="#d96a1c" />
        </radialGradient>
        <linearGradient id={belly} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff6e8" />
          <stop offset="100%" stopColor="#ffe3b8" />
        </linearGradient>
        <linearGradient id={wing} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8833a" />
          <stop offset="100%" stopColor="#b95216" />
        </linearGradient>
        <linearGradient id={beak} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffd65a" />
          <stop offset="100%" stopColor="#f2a01e" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="100" cy="170" rx="46" ry="7" fill="#5a2a12" opacity="0.16" />}
      {/* 尾巴 */}
      <path d="M58 116 C 30 112, 10 98, 2 78 C 26 80, 50 88, 70 100 Z" fill="#b95216" />
      <path d="M56 126 C 30 126, 10 118, -2 106 C 20 102, 48 104, 68 112 Z" fill="#d96a1c" />
      {/* 脚 */}
      <g stroke="#f29a24" strokeWidth="7" strokeLinecap="round" fill="none">
        <path d="M84 148 L 82 168 M 82 168 L 66 170 M 82 168 L 98 170" />
        <path d="M116 148 L 116 168 M 116 168 L 100 170 M 116 168 L 132 170" />
      </g>
      {/* 身体 */}
      <ellipse cx="100" cy="104" rx="58" ry="52" fill={`url(#${body})`} />
      <ellipse cx="94" cy="120" rx="40" ry="30" fill={`url(#${belly})`} />
      {/* 翅膀 */}
      <path d="M72 92 C 94 78, 124 82, 140 102 C 130 126, 96 138, 66 122 C 58 110, 62 98, 72 92 Z" fill={`url(#${wing})`} />
      <path d="M84 102 C 100 96, 118 100, 130 110" stroke="#ffc07a" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
      {/* 头和身体连成一体 */}
      <circle cx="132" cy="62" r="36" fill={`url(#${body})`} />
      {/* 眼睛 */}
      {detailed ? (
        <>
          <circle cx="138" cy="56" r="11" fill="#fff" />
          <circle cx="141" cy="57" r="5.5" fill="#173a52" />
          <circle cx="143" cy="54" r="2" fill="#fff" />
          <ellipse cx="126" cy="74" rx="8" ry="5" fill="#ff8a76" opacity="0.35" />
        </>
      ) : (
        <circle cx="138" cy="56" r="5.5" fill="#173a52" />
      )}
      {/* 嘴 */}
      <path d="M162 60 L 196 52 L 166 72 Z" fill={`url(#${beak})`} />
      <path d="M166 72 L 192 80 L 164 80 Z" fill="#e07f16" />
      {/* 头顶小羽 */}
      <path d="M124 28 C 118 14, 132 8, 142 18 C 136 22, 132 26, 132 32 Z" fill="#b95216" />
    </svg>
  )
}
