import { useId, type CSSProperties } from 'react'

interface CampfireProps {
  className?: string
  style?: CSSProperties
  /** 火苗大小层级：0 刚点着，1 中等，2 暖洋洋 */
  level?: 0 | 1 | 2
}

/** 小石头围着的小火堆：两根小柴 + 上面的火苗，安全正向的篝火形象 */
export function Campfire({ className, style, level = 2 }: CampfireProps) {
  const uid = useId().replace(/:/g, '')
  const outer = `ss-fire-camp-outer-${uid}`
  const mid = `ss-fire-camp-mid-${uid}`
  const core = `ss-fire-camp-core-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 220 190" aria-hidden focusable="false">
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
      {/* 围一圈小石头 */}
      <g fill="#b9a68e">
        <ellipse cx="42" cy="166" rx="18" ry="12" />
        <ellipse cx="76" cy="174" rx="16" ry="10" />
        <ellipse cx="110" cy="178" rx="17" ry="10" />
        <ellipse cx="144" cy="174" rx="16" ry="10" />
        <ellipse cx="178" cy="166" rx="18" ry="12" />
      </g>
      <g fill="#9c8871">
        <ellipse cx="42" cy="162" rx="18" ry="6" />
        <ellipse cx="110" cy="174" rx="17" ry="6" />
        <ellipse cx="178" cy="162" rx="18" ry="6" />
      </g>
      {/* 两根小柴交叉 */}
      <g>
        <rect x="58" y="138" width="104" height="22" rx="11" fill="#9b6133" transform="rotate(-16 110 149)" />
        <rect x="58" y="138" width="104" height="22" rx="11" fill="#7a4a22" transform="rotate(16 110 149)" />
        <ellipse cx="60" cy="149" rx="7" ry="10" fill="#c98a4c" transform="rotate(-16 60 149)" />
        <ellipse cx="160" cy="149" rx="7" ry="10" fill="#b06f36" transform="rotate(16 160 149)" />
      </g>
      {/* 火苗：外层按层级缩放，内层随 CSS 动效摇摆 */}
      <g className="ss-fire-campfire-flame" data-level={level}>
        <g className="ss-fire-campfire-flame-sway">
          <path
            d="M110 16 C 124 40, 146 60, 146 90 C 146 114, 130 126, 110 126 C 90 126, 74 114, 74 90 C 74 62, 94 44, 110 16 Z"
            fill={`url(#${outer})`}
          />
          <path
            d="M110 54 C 119 66, 129 78, 129 96 C 129 110, 121 119, 110 119 C 99 119, 91 110, 91 96 C 91 80, 101 66, 110 54 Z"
            fill={`url(#${mid})`}
          />
          <path
            d="M110 84 C 115 91, 118 99, 118 106 C 118 113, 115 117, 110 117 C 105 117, 102 113, 102 106 C 102 99, 105 91, 110 84 Z"
            fill={`url(#${core})`}
          />
        </g>
      </g>
    </svg>
  )
}
