import type { CSSProperties } from 'react'

interface TreasureProps {
  className?: string
  style?: CSSProperties
  /** 预留：是否为完整装饰版本（小星星目前样式一致） */
  detailed?: boolean
}

/** 小布熊：宝箱旁边的小宝贝之一 */
export function Bear({ className, style }: TreasureProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <ellipse cx="60" cy="110" rx="30" ry="7" fill="#3a2410" opacity="0.18" />
      <circle cx="36" cy="34" r="12" fill="#9c6b3a" />
      <circle cx="84" cy="34" r="12" fill="#9c6b3a" />
      <circle cx="36" cy="34" r="6" fill="#e8b983" />
      <circle cx="84" cy="34" r="6" fill="#e8b983" />
      <circle cx="60" cy="54" r="32" fill="#b98147" />
      <ellipse cx="60" cy="64" rx="15" ry="12" fill="#e8b983" />
      <circle cx="48" cy="48" r="3.5" fill="#3a2410" />
      <circle cx="72" cy="48" r="3.5" fill="#3a2410" />
      <circle cx="60" cy="60" r="4" fill="#5a3214" />
      <path d="M60 64 q 0 6 -6 7 m 6 -7 q 0 6 6 7" stroke="#5a3214" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="60" cy="94" rx="22" ry="18" fill="#b98147" />
      <circle cx="36" cy="92" r="10" fill="#b98147" />
      <circle cx="84" cy="92" r="10" fill="#b98147" />
    </svg>
  )
}

/** 小花皮球：宝箱旁边的小宝贝之一 */
export function Ball({ className, style }: TreasureProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <ellipse cx="60" cy="108" rx="32" ry="8" fill="#3a2410" opacity="0.18" />
      <circle cx="60" cy="60" r="38" fill="#ff8f7a" />
      <path d="M60 22 a 38 38 0 0 1 0 76 Z" fill="#ffd6e2" />
      <path d="M22 60 h 76 M60 22 q -18 38 0 76 M60 22 q 18 38 0 76" stroke="#fff" strokeWidth="3" fill="none" />
      <circle cx="60" cy="60" r="10" fill="#fff" stroke="#ff8f7a" strokeWidth="3" />
      <circle cx="44" cy="44" r="6" fill="#fff" opacity="0.55" />
    </svg>
  )
}

/** 小星星：宝箱旁边的小宝贝之一 */
export function Star({ className, style }: TreasureProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <ellipse cx="60" cy="106" rx="28" ry="7" fill="#3a2410" opacity="0.16" />
      <path
        d="M60 16 l 11 27 29 3 -22 19 7 29 -25 -15 -25 15 7 -29 -22 -19 29 -3 Z"
        fill="#ffd84d"
        stroke="#e6a92c"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="52" r="5" fill="#fff" opacity="0.7" />
    </svg>
  )
}
