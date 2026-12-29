import { useId, type CSSProperties } from 'react'

interface FlameProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整火苗 */
  detailed?: boolean
}

/** 暖融融的小火苗：地图预览、认环节与装饰用 */
export function Flame({ className, style, detailed = true }: FlameProps) {
  const uid = useId().replace(/:/g, '')
  const outer = `ss-fire-flame-outer-${uid}`
  const mid = `ss-fire-flame-mid-${uid}`
  const core = `ss-fire-flame-core-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 140" aria-hidden focusable="false">
      <defs>
        <radialGradient id={outer} cx="50%" cy="62%" r="70%">
          <stop offset="0%" stopColor="#ffb14a" />
          <stop offset="55%" stopColor="#ff7a2f" />
          <stop offset="100%" stopColor="#e8481f" />
        </radialGradient>
        <linearGradient id={mid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe066" />
          <stop offset="100%" stopColor="#ffb52e" />
        </linearGradient>
        <linearGradient id={core} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff6d8" />
          <stop offset="100%" stopColor="#ffe9a8" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="132" rx="30" ry="6" fill="#5a2a10" opacity="0.2" />}
      <path
        d="M60 6 C 76 32, 102 56, 102 88 C 102 114, 84 128, 60 128 C 36 128, 18 114, 18 88 C 18 58, 42 38, 60 6 Z"
        fill={`url(#${outer})`}
      />
      <path
        d="M60 50 C 70 64, 82 78, 82 96 C 82 112, 72 122, 60 122 C 48 122, 38 112, 38 96 C 38 80, 50 64, 60 50 Z"
        fill={`url(#${mid})`}
      />
      <path
        d="M60 82 C 66 90, 70 99, 70 108 C 70 116, 66 120, 60 120 C 54 120, 50 116, 50 108 C 50 99, 54 90, 60 82 Z"
        fill={`url(#${core})`}
      />
    </svg>
  )
}
