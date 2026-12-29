import { useId, type CSSProperties } from 'react'

interface BerryBowlProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整小碗 */
  detailed?: boolean
}

/** 装着两颗红浆果的木碗：地图预览、认环节和看图题共用 */
export function BerryBowl({ className, style, detailed = true }: BerryBowlProps) {
  const uid = useId().replace(/:/g, '')
  const bowl = `ss-few-bowl-${uid}`
  const berry = `ss-few-bowl-berry-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 140" aria-hidden focusable="false">
      <defs>
        <linearGradient id={bowl} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d9a066" />
          <stop offset="100%" stopColor="#a9692f" />
        </linearGradient>
        <radialGradient id={berry} cx="36%" cy="30%" r="82%">
          <stop offset="0%" stopColor="#ff9a86" />
          <stop offset="55%" stopColor="#ef5350" />
          <stop offset="100%" stopColor="#c62828" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="80" cy="128" rx="52" ry="7" fill="#7a4a1c" opacity="0.18" />}
      {/* 碗里的浆果 */}
      <g>
        <circle cx="62" cy="62" r="22" fill={`url(#${berry})`} />
        <circle cx="98" cy="60" r="22" fill={`url(#${berry})`} />
        <path d="M58 42 C 64 34, 74 34, 78 39" stroke="#66bb6a" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M94 40 C 100 32, 110 32, 114 37" stroke="#66bb6a" strokeWidth="4" strokeLinecap="round" fill="none" />
        <ellipse cx="55" cy="55" rx="6" ry="4" fill="#fff" opacity="0.4" />
        <ellipse cx="91" cy="53" rx="6" ry="4" fill="#fff" opacity="0.4" />
      </g>
      {/* 木碗 */}
      <path
        d="M18 68 L 142 68 C 138 102, 116 124, 80 124 C 44 124, 22 102, 18 68 Z"
        fill={`url(#${bowl})`}
      />
      <ellipse cx="80" cy="68" rx="62" ry="12" fill="#8a5424" />
      <path d="M26 76 C 50 84, 110 84, 134 76" stroke="#7c4a1d" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.5" />
    </svg>
  )
}
