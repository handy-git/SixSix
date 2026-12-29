import { useId, type CSSProperties } from 'react'

interface KiteProps {
  className?: string
  style?: CSSProperties
  /** 风筝主体颜色 */
  color?: string
}

/** 小风筝：玩环节道具，三只风筝各用一个暖色 */
export function Kite({ className, style, color = '#ff8a5c' }: KiteProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-sky-kite-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 130" aria-hidden focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color} />
          <stop offset="100%" stopColor="#e05a34" />
        </linearGradient>
      </defs>
      <path d="M50 12 L76 44 L50 82 L24 44 Z" fill={`url(#${body})`} stroke="#c24326" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M50 12 L50 82 M24 44 L76 44" stroke="#ffe9d6" strokeWidth="2" strokeLinecap="round" />
      <path d="M50 82 Q 46 94 40 102 Q 36 108 40 114" fill="none" stroke="#7a5a3a" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M34 100 L46 104 L34 108 Z" fill="#ffd94d" stroke="#e0a92e" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M36 112 L48 116 L36 120 Z" fill="#7cc94f" stroke="#4f9c35" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}
