import { useId, type CSSProperties } from 'react'

export interface FruitProps {
  className?: string
  style?: CSSProperties
  detailed?: boolean
}

/** 圆西瓜：深绿条纹配浅绿瓜皮 */
export function Watermelon({ className, style, detailed = true }: FruitProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-knife-wm-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="30%" r="82%">
          <stop offset="0%" stopColor="#7fc95a" />
          <stop offset="55%" stopColor="#4aa63e" />
          <stop offset="100%" stopColor="#2f7d2c" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="110" rx="34" ry="6" fill="#5a2a12" opacity="0.16" />}
      <circle cx="60" cy="62" r="42" fill={`url(#${body})`} />
      <path d="M 40 26 C 34 46, 34 78, 42 96" stroke="#2c7428" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.85" />
      <path d="M 60 22 C 57 44, 57 80, 60 100" stroke="#2c7428" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.85" />
      <path d="M 80 26 C 86 46, 86 78, 78 96" stroke="#2c7428" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.85" />
      <path d="M 56 20 C 58 12, 64 8, 70 6" stroke="#7b4a22" strokeWidth="5" strokeLinecap="round" fill="none" />
      <ellipse cx="44" cy="44" rx="10" ry="14" transform="rotate(20 44 44)" fill="#b8e894" opacity="0.5" />
    </svg>
  )
}

/** 红苹果：果柄配一片绿叶 */
export function AppleFruit({ className, style, detailed = true }: FruitProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-knife-ap-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="36%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#ff7b66" />
          <stop offset="55%" stopColor="#f0403a" />
          <stop offset="100%" stopColor="#b81f26" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="110" rx="32" ry="6" fill="#5a2a12" opacity="0.16" />}
      <path
        d="M60 40 C 48 26, 25 26, 16 44 C 5 66, 13 98, 35 110 C 46 116, 55 111, 60 103 C 65 111, 74 116, 85 110 C 107 98, 115 66, 104 44 C 95 26, 72 26, 60 40 Z"
        fill={`url(#${body})`}
      />
      <path d="M60 40 C 59 30, 62 20, 67 12" stroke="#7b4a22" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M67 26 C 77 10, 99 8, 111 13 C 106 29, 86 39, 67 26 Z" fill="#6ec24d" />
      {detailed && <ellipse cx="40" cy="54" rx="11" ry="16" transform="rotate(22 40 54)" fill="#fff" opacity="0.28" />}
    </svg>
  )
}

/** 甜橙子：圆橙配一片小叶 */
export function OrangeFruit({ className, style, detailed = true }: FruitProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-knife-or-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="30%" r="82%">
          <stop offset="0%" stopColor="#ffc25e" />
          <stop offset="55%" stopColor="#f79a2b" />
          <stop offset="100%" stopColor="#d9761a" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="110" rx="33" ry="6" fill="#5a2a12" opacity="0.16" />}
      <circle cx="60" cy="64" r="42" fill={`url(#${body})`} />
      <path d="M58 22 C 60 15, 66 11, 72 10" stroke="#7b4a22" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M70 24 C 80 12, 96 12, 104 18 C 98 30, 82 32, 70 24 Z" fill="#6ec24d" />
      <ellipse cx="44" cy="46" rx="10" ry="14" transform="rotate(20 44 46)" fill="#ffe9b0" opacity="0.5" />
      <circle cx="74" cy="80" r="3" fill="#e8831f" opacity="0.7" />
      <circle cx="56" cy="86" r="3" fill="#e8831f" opacity="0.7" />
    </svg>
  )
}
