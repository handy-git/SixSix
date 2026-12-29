import { useId, type CSSProperties } from 'react'

interface SheepProps {
  className?: string
  style?: CSSProperties
  /** 是否带阴影与绒毛高光的完整造型 */
  detailed?: boolean
}

/** 毛茸茸的小绵羊：云朵一样的卷毛、浅米色脸和粉色小耳朵 */
export function Sheep({ className, style, detailed = true }: SheepProps) {
  const uid = useId().replace(/:/g, '')
  const wool = `ss-sheep-wool-${uid}`
  const face = `ss-sheep-face-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 200 180" aria-hidden focusable="false">
      <defs>
        <radialGradient id={wool} cx="38%" cy="26%" r="86%">
          <stop offset="0%" stopColor="#fffdf6" />
          <stop offset="55%" stopColor="#f3ecd9" />
          <stop offset="100%" stopColor="#dccfa9" />
        </radialGradient>
        <radialGradient id={face} cx="42%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#fff4e0" />
          <stop offset="100%" stopColor="#f1d9b4" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="100" cy="168" rx="62" ry="9" fill="#3a2a14" opacity="0.18" />}
      {/* 腿 */}
      <g fill="#6b4a2a">
        <rect x="70" y="138" width="14" height="28" rx="6" />
        <rect x="116" y="138" width="14" height="28" rx="6" />
      </g>
      {/* 耳朵 */}
      <ellipse cx="52" cy="86" rx="18" ry="11" fill="#e9c9a0" transform="rotate(-24 52 86)" />
      <ellipse cx="148" cy="86" rx="18" ry="11" fill="#e9c9a0" transform="rotate(24 148 86)" />
      <ellipse cx="55" cy="88" rx="9" ry="5.5" fill="#f7b8b0" transform="rotate(-24 55 88)" />
      <ellipse cx="145" cy="88" rx="9" ry="5.5" fill="#f7b8b0" transform="rotate(24 145 88)" />
      {/* 卷毛身体 */}
      <g fill={`url(#${wool})`}>
        <circle cx="62" cy="96" r="38" />
        <circle cx="100" cy="76" r="46" />
        <circle cx="138" cy="96" r="38" />
        <circle cx="80" cy="66" r="28" />
        <circle cx="120" cy="62" r="28" />
      </g>
      {detailed && (
        <g fill="#fff" opacity="0.55">
          <circle cx="78" cy="60" r="8" />
          <circle cx="118" cy="54" r="7" />
          <circle cx="138" cy="80" r="6" />
        </g>
      )}
      {/* 脸 */}
      <ellipse cx="100" cy="106" rx="34" ry="30" fill={`url(#${face})`} />
      {/* 眼睛 */}
      <circle cx="88" cy="100" r="6.5" fill="#3a2414" />
      <circle cx="112" cy="100" r="6.5" fill="#3a2414" />
      <circle cx="90" cy="98" r="2.2" fill="#fff" />
      <circle cx="114" cy="98" r="2.2" fill="#fff" />
      {/* 腮红和嘴 */}
      <ellipse cx="80" cy="114" rx="6.5" ry="4" fill="#f7a89a" opacity="0.6" />
      <ellipse cx="120" cy="114" rx="6.5" ry="4" fill="#f7a89a" opacity="0.6" />
      <path d="M94 118 Q 100 124 106 118" stroke="#7a4a26" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  )
}

interface WoolPuffProps {
  className?: string
  style?: CSSProperties
}

/** 背上的一团蓬松羊毛：玩环节可点剪的道具 */
export function WoolPuff({ className, style }: WoolPuffProps) {
  const uid = useId().replace(/:/g, '')
  const wool = `ss-sheep-puff-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 90 70" aria-hidden focusable="false">
      <defs>
        <radialGradient id={wool} cx="38%" cy="28%" r="86%">
          <stop offset="0%" stopColor="#fffdf6" />
          <stop offset="55%" stopColor="#f3ecd9" />
          <stop offset="100%" stopColor="#dccfa9" />
        </radialGradient>
      </defs>
      <g fill={`url(#${wool})`}>
        <circle cx="26" cy="40" r="20" />
        <circle cx="46" cy="28" r="24" />
        <circle cx="66" cy="40" r="20" />
        <circle cx="36" cy="24" r="14" />
        <circle cx="58" cy="22" r="14" />
      </g>
      <g fill="#fff" opacity="0.55">
        <circle cx="36" cy="20" r="5" />
        <circle cx="58" cy="18" r="4.5" />
      </g>
    </svg>
  )
}
