import { useId, type CSSProperties } from 'react'

interface BottleProps {
  className?: string
  style?: CSSProperties
  /** 是否带投影 */
  detailed?: boolean
}

/** 出门带的小水壶：浅蓝色瓶身，深蓝色瓶盖，带提绳 */
export function Bottle({ className, style, detailed = true }: BottleProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-go-bottle-body-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 90 130" aria-hidden focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9be8fb" />
          <stop offset="50%" stopColor="#5cc8f0" />
          <stop offset="100%" stopColor="#3ba6e2" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="45" cy="120" rx="26" ry="7" fill="#3a2410" opacity="0.2" />}
      {/* 提绳 */}
      <path d="M30 26 C 20 10, 70 10, 60 26" stroke="#3ba6e2" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* 瓶盖 */}
      <rect x="32" y="18" width="26" height="16" rx="5" fill="#2f7fb8" stroke="#1f5f8f" strokeWidth="3" />
      {/* 瓶身 */}
      <path d="M28 38 C 28 32, 62 32, 62 38 L62 108 C 62 118, 54 122, 45 122 C 36 122, 28 118, 28 108 Z" fill={`url(#${body})`} stroke="#2f7fb8" strokeWidth="3" />
      {/* 标签 */}
      <rect x="33" y="62" width="24" height="30" rx="6" fill="#fff7e6" opacity="0.85" />
      <path d="M37 72 L53 72 M37 80 L53 80" stroke="#2f7fb8" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      <ellipse cx="36" cy="46" rx="5" ry="10" fill="#fff" opacity="0.45" />
    </svg>
  )
}
