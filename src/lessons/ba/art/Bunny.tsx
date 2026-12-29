import { useId, type CSSProperties } from 'react'

interface BunnyProps {
  className?: string
  style?: CSSProperties
  /** 是否带地面投影的完整小兔子 */
  detailed?: boolean
}

/** 背对镜头的小白兔：长耳朵、圆身子和一团棉花似的短尾巴 */
export function Bunny({ className, style, detailed = true }: BunnyProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-ba-bunny-body-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdf3f3" />
          <stop offset="100%" stopColor="#ecc9c9" />
        </linearGradient>
      </defs>

      {detailed && <ellipse cx="60" cy="110" rx="34" ry="6" fill="#5a3a12" opacity="0.16" />}

      {/* 长耳朵 */}
      <path d="M48 34 C 42 16, 46 6, 54 6 C 60 14, 60 26, 56 36 Z" fill={`url(#${body})`} />
      <path d="M72 34 C 78 16, 74 6, 66 6 C 60 14, 60 26, 64 36 Z" fill={`url(#${body})`} />
      <path d="M50 28 C 48 18, 50 12, 53 11" stroke="#f2a9a9" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M70 28 C 72 18, 70 12, 67 11" stroke="#f2a9a9" strokeWidth="2.6" strokeLinecap="round" fill="none" />

      {/* 身子 */}
      <ellipse cx="60" cy="76" rx="34" ry="32" fill={`url(#${body})`} />
      {/* 棉花短尾巴 */}
      <circle cx="60" cy="102" r="12" fill="#fffdf8" />
      <circle cx="55" cy="100" r="5" fill="#ffffff" opacity="0.85" />
    </svg>
  )
}
