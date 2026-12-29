import { useId, type CSSProperties } from 'react'

interface RiceGrainProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整米粒 */
  detailed?: boolean
}

/** 一粒饱满的白大米：细长椭圆，奶白偏暖，带一点米黄色描边 */
export function RiceGrain({ className, style, detailed = true }: RiceGrainProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-rice-grain-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 64 96" aria-hidden focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fffdf6" />
          <stop offset="55%" stopColor="#fbf0d8" />
          <stop offset="100%" stopColor="#ecd9ad" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="32" cy="88" rx="16" ry="5" fill="#5a2a12" opacity="0.16" />}
      <path
        d="M32 10 C 44 18, 50 34, 49 50 C 48 68, 42 82, 32 86 C 22 82, 16 68, 15 50 C 14 34, 20 18, 32 10 Z"
        fill={`url(#${body})`}
        stroke="#d9bd82"
        strokeWidth="3"
      />
      <path
        d="M26 22 C 22 32, 21 46, 24 58"
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />
      <path
        d="M38 66 C 36 72, 33 77, 29 80"
        stroke="#e6cd96"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
    </svg>
  )
}
