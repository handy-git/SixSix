import { useId, type CSSProperties } from 'react'

interface UmbrellaProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整小伞 */
  detailed?: boolean
}

/** 一把撑开的蓝紫色小伞：地图预览、认环节插画和看图题面共用 */
export function Umbrella({ className, style, detailed = true }: UmbrellaProps) {
  const uid = useId().replace(/:/g, '')
  const canopy = `ss-umbrella-canopy-${uid}`
  const canopyAlt = `ss-umbrella-canopy-alt-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 200 190" aria-hidden focusable="false">
      <defs>
        <linearGradient id={canopy} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6fb7f5" />
          <stop offset="100%" stopColor="#3f7fd6" />
        </linearGradient>
        <linearGradient id={canopyAlt} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9d8fe8" />
          <stop offset="100%" stopColor="#6f5bd0" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="100" cy="176" rx="42" ry="7" fill="#2a3a66" opacity="0.16" />}
      {/* 伞杆与弯钩 */}
      <path
        d="M100 106 V150 C 100 168, 118 168, 118 155"
        stroke="#8a5a2c"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      {/* 伞面分瓣 */}
      <path
        d="M10 108 C 18 50, 60 24, 100 24 C 140 24, 182 50, 190 108 C 172 96, 154 96, 140 108 C 126 96, 114 96, 100 108 C 86 96, 74 96, 60 108 C 46 96, 28 96, 10 108 Z"
        fill={`url(#${canopy})`}
      />
      <path d="M100 24 C 78 30, 62 66, 60 108 C 74 96, 86 96, 100 108 Z" fill={`url(#${canopyAlt})`} opacity="0.9" />
      <path d="M100 24 C 122 30, 138 66, 140 108 C 126 96, 114 96, 100 108 Z" fill={`url(#${canopyAlt})`} opacity="0.9" />
      {/* 伞骨 */}
      <g stroke="#2c5da8" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7">
        <path d="M100 26 L 100 108" />
        <path d="M100 26 L 60 108" />
        <path d="M100 26 L 140 108" />
        <path d="M100 26 L 10 108" />
        <path d="M100 26 L 190 108" />
      </g>
      {/* 伞顶珠 */}
      <circle cx="100" cy="20" r="7" fill="#6f5bd0" stroke="#4a3aa0" strokeWidth="3" />
      {/* 高光 */}
      <path d="M44 62 C 52 44, 70 34, 88 32" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.4" />
    </svg>
  )
}
