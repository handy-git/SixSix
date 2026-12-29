import { useId, type CSSProperties } from 'react'

interface DucklingProps {
  className?: string
  style?: CSSProperties
  detailed?: boolean
}

/** 小黄鸭：侧身朝右，橙黄色扁嘴和小脚，圆滚滚毛茸茸 */
export function Duckling({ className, style, detailed = true }: DucklingProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-return-duck-body-${uid}`
  const belly = `ss-return-duck-belly-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 200 190" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="36%" cy="26%" r="84%">
          <stop offset="0%" stopColor="#ffe87a" />
          <stop offset="50%" stopColor="#ffd43b" />
          <stop offset="100%" stopColor="#f2a91f" />
        </radialGradient>
        <linearGradient id={belly} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3b8" />
          <stop offset="100%" stopColor="#ffe27a" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="100" cy="176" rx="60" ry="9" fill="#3a2410" opacity="0.2" />}
      {/* 脚 */}
      <g stroke="#f29a24" strokeWidth="7" strokeLinecap="round" fill="none">
        <path d="M86 150 L 84 172 M 84 172 L 66 174 M 84 172 L 102 174" />
        <path d="M116 150 L 116 172 M 116 172 L 98 174 M 116 172 L 134 174" />
      </g>
      {/* 尾巴 */}
      <path d="M60 108 C 30 104, 12 92, 4 74 C 28 76, 52 84, 72 96 Z" fill="#f2a91f" />
      {/* 身体 */}
      <ellipse cx="100" cy="106" rx="58" ry="52" fill={`url(#${body})`} />
      <ellipse cx="96" cy="122" rx="40" ry="30" fill={`url(#${belly})`} opacity="0.85" />
      {/* 翅膀 */}
      <path d="M72 90 C 92 76, 122 80, 138 100 C 128 126, 94 136, 66 120 C 58 108, 62 96, 72 90 Z" fill="#f2b52e" />
      <path d="M84 100 C 100 94, 118 98, 128 108" stroke="#e99a16" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
      {/* 头 */}
      <circle cx="138" cy="62" r="36" fill={`url(#${body})`} />
      {/* 扁嘴 */}
      <path d="M168 56 C 184 54, 192 60, 188 68 C 184 76, 172 74, 164 70 Z" fill="#f29a24" stroke="#d97f14" strokeWidth="2.5" />
      <path d="M168 62 C 176 62, 182 62, 186 62" stroke="#d97f14" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* 眼睛 */}
      <circle cx="146" cy="54" r="6.5" fill="#3a2214" />
      <circle cx="148" cy="52" r="2.2" fill="#fff" />
      {/* 头顶绒毛 */}
      <path d="M126 30 C 124 20, 134 16, 140 22 C 136 26, 134 30, 134 34 Z" fill="#f2a91f" />
    </svg>
  )
}
