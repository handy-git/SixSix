import { useId, type CSSProperties } from 'react'

interface CarrotProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整胡萝卜 */
  detailed?: boolean
}

/** 橙红的小胡萝卜：地图预览、认环节、练习进度和玩环节装饰用 */
export function Carrot({ className, style, detailed = true }: CarrotProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-two-carrot-body-${uid}`
  const shade = `ss-two-carrot-shade-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 140" aria-hidden focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffab52" />
          <stop offset="45%" stopColor="#f78a2e" />
          <stop offset="100%" stopColor="#e2681a" />
        </linearGradient>
        <linearGradient id={shade} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffd9a8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffd9a8" stopOpacity="0" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="132" rx="30" ry="5" fill="#5a3a18" opacity="0.16" />}
      {/* 叶子 */}
      <g fill="#58a844">
        <path d="M58 30 C 44 18, 34 10, 24 4 C 34 16, 44 24, 56 32 Z" />
        <path d="M62 28 C 62 14, 66 6, 72 0 C 74 12, 70 22, 64 30 Z" fill="#6cbf52" />
        <path d="M64 30 C 78 20, 88 14, 98 10 C 88 22, 76 28, 66 34 Z" fill="#4c9a3c" />
      </g>
      {/* 萝卜身体 */}
      <path
        d="M38 34 C 38 28, 82 28, 82 34 C 82 66, 74 100, 60 130 C 46 100, 38 66, 38 34 Z"
        fill={`url(#${body})`}
      />
      <path d="M44 40 C 42 66, 48 96, 58 122" stroke={`url(#${shade})`} strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* 萝卜横纹 */}
      <g stroke="#c85a14" strokeWidth="3" strokeLinecap="round" opacity="0.55">
        <path d="M46 54 L 58 52" />
        <path d="M44 74 L 56 72" />
        <path d="M48 94 L 58 92" />
      </g>
    </svg>
  )
}
