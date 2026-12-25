import { useId, type CSSProperties } from 'react'

interface AppleProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整立体苹果 */
  detailed?: boolean
}

/** 森林识字乐园的立体红苹果，带高光、果柄和绿叶 */
export function Apple({ className, style, detailed = true }: AppleProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-apple-body-${uid}`
  const leaf = `ss-apple-leaf-${uid}`
  const shine = `ss-apple-shine-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 132" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="36%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#ff7b66" />
          <stop offset="28%" stopColor="#f7403a" />
          <stop offset="62%" stopColor="#dd2229" />
          <stop offset="100%" stopColor="#9c0f1c" />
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
      {/* 底部柔和落影 */}
      {detailed && <ellipse cx="60" cy="124" rx="36" ry="6" fill="#5a2a12" opacity="0.18" />}
      {/* 果身 */}
      <path
        d="M60 38 C 48 23, 25 23, 15 42 C 3 64, 11 98, 33 112 C 44 119, 54 114, 60 106 C 66 114, 76 119, 87 112 C 109 98, 117 64, 105 42 C 95 23, 72 23, 60 38 Z"
        fill={`url(#${body})`}
      />
      {/* 顶部果窝暗部 */}
      <path d="M44 36 C 52 42, 68 42, 76 36 C 70 46, 50 46, 44 36 Z" fill="#8f0f1b" opacity="0.55" />
      {/* 底部反光 */}
      <path d="M30 96 C 42 108, 54 106, 60 100 C 66 106, 78 108, 90 96 C 82 110, 70 114, 60 106 C 50 114, 38 110, 30 96 Z" fill="#ff8a70" opacity="0.35" />
      {/* 高光 */}
      {detailed && (
        <>
          <ellipse cx="40" cy="54" rx="15" ry="21" transform="rotate(22 40 54)" fill={`url(#${shine})`} opacity="0.75" />
          <ellipse cx="36" cy="48" rx="5.5" ry="8" transform="rotate(22 36 48)" fill="#fff" opacity="0.85" />
          <circle cx="86" cy="88" r="9" fill="#ff9a86" opacity="0.28" />
        </>
      )}
      {/* 果柄 */}
      <path d="M60 38 C 59 28, 62 18, 67 10" stroke="#7b4a22" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M60 36 C 59 28, 61 20, 65 13" stroke="#a86a35" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.8" />
      {/* 绿叶 */}
      <path d="M66 24 C 76 6, 100 3, 113 9 C 108 26, 88 36, 66 24 Z" fill={`url(#${leaf})`} />
      <path d="M70 24 C 84 18, 98 13, 108 10" stroke="#2f7a24" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.7" />
    </svg>
  )
}
