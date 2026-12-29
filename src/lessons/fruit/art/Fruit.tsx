import { useId, type CSSProperties } from 'react'

interface FruitProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整立体果子 */
  detailed?: boolean
}

/** 果园里饱满的黄桃子，暖橙渐变、带果柄和绿叶 */
export function Fruit({ className, style, detailed = true }: FruitProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-fruit-body-${uid}`
  const leaf = `ss-fruit-leaf-${uid}`
  const shine = `ss-fruit-shine-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 132" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#ffd86a" />
          <stop offset="34%" stopColor="#ffab3d" />
          <stop offset="68%" stopColor="#f27a26" />
          <stop offset="100%" stopColor="#c24f16" />
        </radialGradient>
        <linearGradient id={leaf} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9be05a" />
          <stop offset="55%" stopColor="#5fbe3c" />
          <stop offset="100%" stopColor="#3c8f2c" />
        </linearGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="124" rx="36" ry="6" fill="#5a2a12" opacity="0.18" />}
      <path
        d="M60 40 C 50 26, 26 26, 16 44 C 5 65, 12 99, 33 112 C 44 119, 54 115, 60 107 C 66 115, 76 119, 87 112 C 108 99, 115 65, 104 44 C 94 26, 70 26, 60 40 Z"
        fill={`url(#${body})`}
      />
      <path d="M60 40 C 57 56, 57 86, 60 106" stroke="#c95a1c" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.5" />
      <path d="M30 96 C 42 108, 54 106, 60 100 C 66 106, 78 108, 90 96 C 82 110, 70 114, 60 106 C 50 114, 38 110, 30 96 Z" fill="#ffb87a" opacity="0.35" />
      {detailed && (
        <>
          <ellipse cx="40" cy="54" rx="15" ry="21" transform="rotate(22 40 54)" fill={`url(#${shine})`} opacity="0.75" />
          <ellipse cx="36" cy="48" rx="5.5" ry="8" transform="rotate(22 36 48)" fill="#fff" opacity="0.85" />
          <circle cx="86" cy="88" r="9" fill="#ffcf9a" opacity="0.28" />
        </>
      )}
      <path d="M60 40 C 59 30, 62 20, 67 12" stroke="#7b4a22" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M60 38 C 59 30, 61 22, 65 15" stroke="#a86a35" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.8" />
      <path d="M66 26 C 76 8, 100 5, 113 11 C 108 28, 88 38, 66 26 Z" fill={`url(#${leaf})`} />
      <path d="M70 26 C 84 20, 98 15, 108 12" stroke="#2f7a24" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.7" />
    </svg>
  )
}
