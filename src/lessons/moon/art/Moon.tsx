import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

interface MoonProps extends LessonArtProps {
  /** 月牙是否带柔和笑脸 */
  face?: boolean
}

/** 暖暖的弯弯月牙：地图预览、认字卡与练环节题面共用 */
export function Moon({ className, style, detailed = true, face = true }: MoonProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-moon-body-${uid}`
  const glow = `ss-moon-glow-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 160" aria-hidden focusable="false">
      <defs>
        <radialGradient id={glow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff3b0" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#ffe27a" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffe27a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={body} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="55%" stopColor="#ffd95e" />
          <stop offset="100%" stopColor="#f2b93a" />
        </linearGradient>
      </defs>
      {detailed && <circle cx="84" cy="80" r="66" fill={`url(#${glow})`} />}
      <path
        d="M 100 36 A 54 54 0 1 0 100 124 A 44 44 0 0 1 100 36 Z"
        fill={`url(#${body})`}
      />
      {face && (
        <g fill="none" stroke="#8a5a1c" strokeWidth="3.4" strokeLinecap="round" opacity="0.85">
          <path d="M 54 72 Q 58 67 63 72" />
          <path d="M 66 86 Q 70 82 74 86" />
          <path d="M 57 96 Q 62 101 68 96" />
        </g>
      )}
      {detailed && (
        <g fill="#fff7d6" opacity="0.75">
          <circle cx="48" cy="56" r="3.5" />
          <circle cx="40" cy="88" r="2.6" />
        </g>
      )}
    </svg>
  )
}
