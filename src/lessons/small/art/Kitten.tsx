import { useId, type CSSProperties } from 'react'

interface KittenProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整小猫咪 */
  detailed?: boolean
}

/** 圆滚滚的小橘猫：地图预览、认环节和看图题共用 */
export function Kitten({ className, style, detailed = true }: KittenProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-small-kitten-body-${uid}`
  const belly = `ss-small-kitten-belly-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 160" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#ffd9a0" />
          <stop offset="50%" stopColor="#f5a95c" />
          <stop offset="100%" stopColor="#e0853a" />
        </radialGradient>
        <radialGradient id={belly} cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#fff6e8" />
          <stop offset="100%" stopColor="#ffe3bd" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="80" cy="146" rx="42" ry="7" fill="#7a4a1c" opacity="0.18" />}
      {/* 尾巴 */}
      <path
        d="M118 118 C 140 116, 146 96, 138 82 C 132 92, 122 96, 112 98 Z"
        fill={`url(#${body})`}
      />
      {/* 身体 */}
      <ellipse cx="80" cy="112" rx="38" ry="32" fill={`url(#${body})`} />
      <ellipse cx="80" cy="120" rx="22" ry="19" fill={`url(#${belly})`} />
      {/* 耳朵 */}
      <path d="M46 58 L 38 26 L 66 42 Z" fill={`url(#${body})`} />
      <path d="M114 58 L 122 26 L 94 42 Z" fill={`url(#${body})`} />
      <path d="M49 52 L 44 34 L 60 43 Z" fill="#ffb9a0" />
      <path d="M111 52 L 116 34 L 100 43 Z" fill="#ffb9a0" />
      {/* 头 */}
      <circle cx="80" cy="62" r="34" fill={`url(#${body})`} />
      {/* 额头花纹 */}
      <path d="M70 34 L 73 44 M 80 32 L 80 44 M 90 34 L 87 44" stroke="#c96f2a" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* 眼睛 */}
      <circle cx="66" cy="60" r="5.5" fill="#fff" />
      <circle cx="94" cy="60" r="5.5" fill="#fff" />
      <circle cx="67" cy="61" r="3" fill="#3a2a18" />
      <circle cx="93" cy="61" r="3" fill="#3a2a18" />
      <circle cx="68" cy="59" r="1.1" fill="#fff" />
      <circle cx="94" cy="59" r="1.1" fill="#fff" />
      {/* 鼻子和嘴 */}
      <path d="M77 70 L 83 70 L 80 74 Z" fill="#ff8f7a" />
      <path d="M80 74 Q 76 78, 72 76 M 80 74 Q 84 78, 88 76" stroke="#8a5a2c" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* 胡须 */}
      <g stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.9">
        <path d="M52 68 L 36 64" />
        <path d="M52 74 L 36 76" />
        <path d="M108 68 L 124 64" />
        <path d="M108 74 L 124 76" />
      </g>
      {/* 小爪子 */}
      <ellipse cx="66" cy="138" rx="10" ry="7" fill={`url(#${belly})`} />
      <ellipse cx="94" cy="138" rx="10" ry="7" fill={`url(#${belly})`} />
    </svg>
  )
}
