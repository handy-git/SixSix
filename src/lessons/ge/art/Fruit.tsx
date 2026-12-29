import { useId, type CSSProperties } from 'react'

interface FruitProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整立体果子 */
  detailed?: boolean
}

/** 暖色系圆桃子：粉色果肉、果缝、果柄和一片绿叶 */
export function Fruit({ className, style, detailed = true }: FruitProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-ge-body-${uid}`
  const leaf = `ss-ge-leaf-${uid}`
  const shine = `ss-ge-shine-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 132" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#ffc09a" />
          <stop offset="30%" stopColor="#ff9d76" />
          <stop offset="64%" stopColor="#f7745a" />
          <stop offset="100%" stopColor="#cf4a3a" />
        </radialGradient>
        <linearGradient id={leaf} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a9e86a" />
          <stop offset="55%" stopColor="#6fc34a" />
          <stop offset="100%" stopColor="#3f9230" />
        </linearGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="124" rx="36" ry="6" fill="#5a2a12" opacity="0.18" />}
      <path
        d="M60 40 C 49 24, 26 22, 15 42 C 3 64, 11 98, 33 112 C 44 119, 54 114, 60 106 C 66 114, 76 119, 87 112 C 109 98, 117 64, 105 42 C 94 22, 71 24, 60 40 Z"
        fill={`url(#${body})`}
      />
      {/* 桃子果缝 */}
      <path d="M60 42 C 58 66, 58 86, 60 106" stroke="#d85645" strokeWidth="3.4" strokeLinecap="round" fill="none" opacity="0.55" />
      <path d="M44 36 C 52 42, 68 42, 76 36 C 70 46, 50 46, 44 36 Z" fill="#c24538" opacity="0.4" />
      {detailed && (
        <>
          <ellipse cx="39" cy="54" rx="15" ry="21" transform="rotate(22 39 54)" fill={`url(#${shine})`} opacity="0.75" />
          <ellipse cx="35" cy="48" rx="5.5" ry="8" transform="rotate(22 35 48)" fill="#fff" opacity="0.85" />
          <circle cx="86" cy="88" r="9" fill="#ffc4ac" opacity="0.28" />
        </>
      )}
      <path d="M60 40 C 59 30, 62 20, 67 12" stroke="#7b4a22" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M60 38 C 59 30, 61 22, 65 15" stroke="#a86a35" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.8" />
      <path d="M66 26 C 76 8, 100 5, 113 11 C 108 28, 88 38, 66 26 Z" fill={`url(#${leaf})`} />
      <path d="M70 26 C 84 20, 98 15, 108 12" stroke="#2f7a24" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.7" />
    </svg>
  )
}
