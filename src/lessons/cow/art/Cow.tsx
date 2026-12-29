import { useId, type CSSProperties } from 'react'

interface CowProps {
  className?: string
  style?: CSSProperties
  /** 是否带阴影与斑纹高光的完整造型 */
  detailed?: boolean
}

/** 牧场里的可爱小奶牛：奶油白身子、棕色小斑、弯弯的牛角和粉色鼻子 */
export function Cow({ className, style, detailed = true }: CowProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-cow-body-${uid}`
  const patch = `ss-cow-patch-${uid}`
  const muzzle = `ss-cow-muzzle-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 200 180" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="26%" r="88%">
          <stop offset="0%" stopColor="#fffdf6" />
          <stop offset="58%" stopColor="#fbeed8" />
          <stop offset="100%" stopColor="#eed9b4" />
        </radialGradient>
        <radialGradient id={patch} cx="40%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#d89a63" />
          <stop offset="100%" stopColor="#b9763f" />
        </radialGradient>
        <radialGradient id={muzzle} cx="45%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#fde7d6" />
          <stop offset="100%" stopColor="#f4c9ae" />
        </radialGradient>
      </defs>

      {detailed && <ellipse cx="100" cy="168" rx="64" ry="9" fill="#3a2a14" opacity="0.18" />}

      {/* 尾巴 */}
      <path d="M156 92 C 172 104, 174 124, 166 138" stroke="#b9763f" strokeWidth="6" strokeLinecap="round" fill="none" />
      <ellipse cx="165" cy="140" rx="7" ry="10" fill="#9c5f31" transform="rotate(18 165 140)" />

      {/* 腿 */}
      <g fill="#b9763f">
        <rect x="62" y="132" width="15" height="28" rx="6" />
        <rect x="123" y="132" width="15" height="28" rx="6" />
      </g>
      <g fill="#7a4a26">
        <rect x="62" y="156" width="15" height="8" rx="4" />
        <rect x="123" y="156" width="15" height="8" rx="4" />
      </g>

      {/* 身体 */}
      <ellipse cx="100" cy="104" rx="60" ry="50" fill={`url(#${body})`} />
      <path d="M58 86 C 66 72, 88 70, 96 82 C 90 96, 70 100, 58 86 Z" fill={`url(#${patch})`} opacity="0.9" />
      <circle cx="138" cy="112" r="13" fill={`url(#${patch})`} opacity="0.9" />

      {/* 耳朵 */}
      <ellipse cx="42" cy="72" rx="20" ry="12" fill="#fbeed8" transform="rotate(-26 42 72)" />
      <ellipse cx="158" cy="72" rx="20" ry="12" fill="#fbeed8" transform="rotate(26 158 72)" />
      <ellipse cx="46" cy="74" rx="10" ry="6" fill="#f6b8a8" transform="rotate(-26 46 74)" />
      <ellipse cx="154" cy="74" rx="10" ry="6" fill="#f6b8a8" transform="rotate(26 154 74)" />

      {/* 牛角 */}
      <path d="M72 46 C 66 32, 70 22, 80 16 C 84 26, 82 38, 80 46 Z" fill="#e8b878" />
      <path d="M128 46 C 134 32, 130 22, 120 16 C 116 26, 118 38, 120 46 Z" fill="#e8b878" />

      {/* 脸 */}
      <ellipse cx="100" cy="78" rx="42" ry="38" fill={`url(#${body})`} />

      {/* 眼睛 */}
      <circle cx="86" cy="74" r="6.5" fill="#3a2414" />
      <circle cx="114" cy="74" r="6.5" fill="#3a2414" />
      <circle cx="88" cy="72" r="2.2" fill="#fff" />
      <circle cx="116" cy="72" r="2.2" fill="#fff" />

      {/* 腮红 */}
      <ellipse cx="76" cy="86" rx="7" ry="4" fill="#f7a89a" opacity="0.6" />
      <ellipse cx="124" cy="86" rx="7" ry="4" fill="#f7a89a" opacity="0.6" />

      {/* 鼻子和嘴 */}
      <ellipse cx="100" cy="94" rx="22" ry="14" fill={`url(#${muzzle})`} />
      <circle cx="92" cy="93" r="3" fill="#9c5f31" />
      <circle cx="108" cy="93" r="3" fill="#9c5f31" />
      <path d="M93 100 Q 100 106 107 100" stroke="#7a4a26" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  )
}
