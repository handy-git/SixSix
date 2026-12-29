import { useId, type CSSProperties } from 'react'

interface BreadLoafProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整立体面包 */
  detailed?: boolean
}

/** 圆圆的小餐包：金黄外皮、十字割纹和芝麻，是「面」字包的专属插画 */
export function BreadLoaf({ className, style, detailed = true }: BreadLoafProps) {
  const uid = useId().replace(/:/g, '')
  const crust = `ss-face-loaf-crust-${uid}`
  const crumb = `ss-face-loaf-crumb-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 110" aria-hidden focusable="false">
      <defs>
        <radialGradient id={crust} cx="38%" cy="26%" r="86%">
          <stop offset="0%" stopColor="#ffd78a" />
          <stop offset="45%" stopColor="#f2a94e" />
          <stop offset="100%" stopColor="#cf7c22" />
        </radialGradient>
        <linearGradient id={crumb} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe9bd" />
          <stop offset="100%" stopColor="#f6c983" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="100" rx="38" ry="7" fill="#3a2410" opacity="0.2" />}
      {/* 面包主体 */}
      <path
        d="M60 18 C 40 14, 20 28, 15 50 C 10 74, 26 94, 60 94 C 94 94, 110 74, 105 50 C 100 28, 80 14, 60 18 Z"
        fill={`url(#${crust})`}
        stroke="#a85f18"
        strokeWidth="3"
      />
      {/* 割纹露出的软瓤 */}
      <path d="M60 26 C 54 44, 54 66, 60 86 C 66 66, 66 44, 60 26 Z" fill={`url(#${crumb})`} opacity="0.9" />
      <path d="M30 44 C 46 40, 74 40, 90 44" stroke={`url(#${crumb})`} strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.85" />
      {/* 芝麻 */}
      <ellipse cx="38" cy="34" rx="3.4" ry="2" fill="#fff3d0" transform="rotate(-18 38 34)" />
      <ellipse cx="78" cy="32" rx="3.4" ry="2" fill="#fff3d0" transform="rotate(14 78 32)" />
      <ellipse cx="88" cy="56" rx="3.4" ry="2" fill="#fff3d0" transform="rotate(24 88 56)" />
      <ellipse cx="28" cy="58" rx="3.4" ry="2" fill="#fff3d0" transform="rotate(-26 28 58)" />
      {/* 高光 */}
      {detailed && (
        <ellipse cx="42" cy="40" rx="10" ry="15" transform="rotate(20 42 40)" fill="#fff" opacity="0.3" />
      )}
    </svg>
  )
}
