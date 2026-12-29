import { useId, type CSSProperties } from 'react'

interface BasketProps {
  className?: string
  style?: CSSProperties
}

/** 果园里的藤编小篮子，带拱形提手和编织纹路 */
export function Basket({ className, style }: BasketProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-fruit-basket-body-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 140 122" aria-hidden focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d99a58" />
          <stop offset="100%" stopColor="#a86632" />
        </linearGradient>
      </defs>
      <path
        d="M30 44 C 30 12, 110 12, 110 44"
        stroke="#8a552c"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M30 44 C 30 12, 110 12, 110 44"
        stroke="#c98a52"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      <path d="M18 40 L122 40 L112 104 Q70 118 28 104 Z" fill={`url(#${body})`} />
      <rect x="14" y="36" width="112" height="18" rx="9" fill="#b97a3f" />
      <rect x="14" y="36" width="112" height="7" rx="3.5" fill="#d99a58" opacity="0.7" />
      <g stroke="#8a552c" strokeWidth="2.6" opacity="0.55">
        <path d="M24 60 H116" />
        <path d="M26 76 H114" />
        <path d="M28 92 H112" />
      </g>
      <g stroke="#7a4a26" strokeWidth="2.4" opacity="0.4">
        <path d="M42 48 L38 102" />
        <path d="M60 48 L58 106" />
        <path d="M80 48 L82 106" />
        <path d="M98 48 L102 102" />
      </g>
      <ellipse cx="70" cy="106" rx="38" ry="6" fill="#5a2a12" opacity="0.16" />
    </svg>
  )
}
