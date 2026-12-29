import { useId, type CSSProperties } from 'react'

interface HatProps {
  className?: string
  style?: CSSProperties
  /** 是否带投影 */
  detailed?: boolean
}

/** 出门戴的遮阳小帽：宽帽檐，暖黄帽身，蓝色帽带 */
export function Hat({ className, style, detailed = true }: HatProps) {
  const uid = useId().replace(/:/g, '')
  const crown = `ss-go-hat-crown-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 90" aria-hidden focusable="false">
      <defs>
        <linearGradient id={crown} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd95e" />
          <stop offset="100%" stopColor="#f2a52b" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="80" rx="44" ry="7" fill="#3a2410" opacity="0.2" />}
      {/* 帽檐 */}
      <ellipse cx="60" cy="62" rx="52" ry="16" fill="#ffc94a" stroke="#c9822f" strokeWidth="3" />
      {/* 帽身 */}
      <path d="M38 58 C 38 26, 82 26, 82 58 Z" fill={`url(#${crown})`} stroke="#c9822f" strokeWidth="3" />
      {/* 帽带 */}
      <path d="M39 52 C 50 58, 70 58, 81 52 L81 59 C 70 65, 50 65, 39 59 Z" fill="#5cc8f0" stroke="#3ba6e2" strokeWidth="2" />
      <ellipse cx="48" cy="36" rx="8" ry="5" fill="#fff" opacity="0.5" />
    </svg>
  )
}
