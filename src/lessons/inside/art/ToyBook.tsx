import { useId, type CSSProperties } from 'react'

interface ToyBookProps {
  className?: string
  style?: CSSProperties
  detailed?: boolean
}

/** 绿色小绘本：玩环节里放进盒子的小东西之一 */
export function ToyBook({ className, style, detailed = true }: ToyBookProps) {
  const uid = useId().replace(/:/g, '')
  const cover = `ss-inside-book-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden focusable="false">
      <defs>
        <linearGradient id={cover} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7ed15b" />
          <stop offset="100%" stopColor="#4ba83a" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="50" cy="90" rx="32" ry="6" fill="#3a2410" opacity="0.2" />}
      <rect x="18" y="22" width="64" height="56" rx="7" fill={`url(#${cover})`} stroke="#357a28" strokeWidth="3" />
      <rect x="18" y="22" width="12" height="56" fill="#3f8f2c" />
      <path d="M50 34 L54 43 L63 43 L56 49 L59 58 L50 52 L41 58 L44 49 L37 43 L46 43 Z" fill="#ffd95e" />
      <path d="M34 66 H66" stroke="#e9f7dd" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
    </svg>
  )
}
