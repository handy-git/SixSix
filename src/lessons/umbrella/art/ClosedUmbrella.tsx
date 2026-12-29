import { useId, type CSSProperties } from 'react'

interface ClosedUmbrellaProps {
  className?: string
  style?: CSSProperties
}

/** 一把收拢立在地上的小伞：玩环节的可点击目标，点一下就撑开 */
export function ClosedUmbrella({ className, style }: ClosedUmbrellaProps) {
  const uid = useId().replace(/:/g, '')
  const fold = `ss-umbrella-fold-${uid}`
  const foldAlt = `ss-umbrella-fold-alt-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 170" aria-hidden focusable="false">
      <defs>
        <linearGradient id={fold} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6fb7f5" />
          <stop offset="100%" stopColor="#3f7fd6" />
        </linearGradient>
        <linearGradient id={foldAlt} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9d8fe8" />
          <stop offset="100%" stopColor="#6f5bd0" />
        </linearGradient>
      </defs>
      {/* 收拢的伞面 */}
      <path
        d="M50 14 C 40 34, 30 74, 26 112 C 26 122, 74 122, 74 112 C 70 74, 60 34, 50 14 Z"
        fill={`url(#${fold})`}
      />
      <path d="M50 14 C 43 36, 36 76, 33 114 C 38 118, 62 118, 67 114 C 64 76, 57 36, 50 14 Z" fill={`url(#${foldAlt})`} opacity="0.85" />
      {/* 收拢的褶皱线 */}
      <g stroke="#2c5da8" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.6">
        <path d="M50 20 C 50 48, 50 84, 50 116" />
        <path d="M38 30 C 36 56, 34 86, 34 112" />
        <path d="M62 30 C 64 56, 66 86, 66 112" />
      </g>
      {/* 绑带 */}
      <rect x="29" y="78" width="42" height="11" rx="5" fill="#ffd66b" stroke="#d99a26" strokeWidth="2" />
      {/* 伞杆与弯钩 */}
      <path d="M50 122 V150 C 50 162, 63 162, 63 153" stroke="#8a5a2c" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* 伞顶珠 */}
      <circle cx="50" cy="12" r="6" fill="#6f5bd0" stroke="#4a3aa0" strokeWidth="2.6" />
    </svg>
  )
}
