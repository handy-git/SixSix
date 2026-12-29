import { useId, type CSSProperties } from 'react'

interface KittyProps {
  className?: string
  style?: CSSProperties
  /** 是否带地面投影的完整小猫咪 */
  detailed?: boolean
}

/** 背对镜头的小橘猫：圆身子、一条弯弯翘起的条纹尾巴 */
export function Kitty({ className, style, detailed = true }: KittyProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-ba-kitty-body-${uid}`
  const tail = `ss-ba-kitty-tail-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2a85a" />
          <stop offset="100%" stopColor="#d97c2e" />
        </linearGradient>
        <linearGradient id={tail} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f2a85a" />
          <stop offset="100%" stopColor="#c96a26" />
        </linearGradient>
      </defs>

      {detailed && <ellipse cx="60" cy="110" rx="34" ry="6" fill="#5a3a12" opacity="0.16" />}

      {/* 弯弯翘起的尾巴 */}
      <path
        d="M84 92 C 104 84, 104 56, 88 48 C 78 43, 70 52, 76 60"
        fill="none"
        stroke={`url(#${tail})`}
        strokeWidth="15"
        strokeLinecap="round"
      />
      <path d="M92 76 L 102 72" stroke="#a84f1c" strokeWidth="4" strokeLinecap="round" />
      <path d="M92 60 L 101 56" stroke="#a84f1c" strokeWidth="4" strokeLinecap="round" />

      {/* 耳朵 */}
      <path d="M40 40 L 36 22 L 54 32 Z" fill="#d97c2e" />
      <path d="M80 40 L 84 22 L 66 32 Z" fill="#d97c2e" />

      {/* 身子 */}
      <ellipse cx="60" cy="78" rx="33" ry="30" fill={`url(#${body})`} />
      {/* 后背条纹 */}
      <path d="M50 56 L 50 70 M 60 52 L 60 68 M 70 56 L 70 70" stroke="#a84f1c" strokeWidth="3.6" strokeLinecap="round" />
    </svg>
  )
}
