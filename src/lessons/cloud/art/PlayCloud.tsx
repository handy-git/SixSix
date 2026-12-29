import type { CSSProperties } from 'react'

interface PlayCloudProps {
  className?: string
  style?: CSSProperties
  /** 云团主色，默认奶白色 */
  color?: string
}

/** 软软的小白云：玩环节道具，三朵小云各用一个柔和暖色描边 */
export function PlayCloud({ className, style, color = '#ffffff' }: PlayCloudProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 160 100" aria-hidden focusable="false">
      <path
        d="M 42 80 C 26 80 16 70 18 58 C 20 46 30 39 41 40 C 45 25 59 15 74 19 C 85 22 92 31 94 41 C 104 32 118 33 126 42 C 134 50 134 62 127 70 C 121 77 112 80 102 80 Z"
        fill={color}
        stroke="#d9cdf0"
        strokeWidth="3"
        strokeLinejoin="round"
        opacity="0.95"
      />
      <ellipse cx="62" cy="58" rx="16" ry="10" fill="#ffffff" opacity="0.55" />
    </svg>
  )
}
