import { useId, type CSSProperties } from 'react'

interface FishProps {
  className?: string
  style?: CSSProperties
  /** wait：等着吃鱼食；happy：吃到啦，张嘴笑 */
  pose?: 'wait' | 'happy'
  detailed?: boolean
}

/** 池塘里的橘色小金鱼：侧身朝右，蓝鳍蓝尾，圆眼睛 */
export function Fish({ className, style, pose = 'wait', detailed = true }: FishProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-fish-body-${uid}`
  const fin = `ss-fish-fin-${uid}`
  const shine = `ss-fish-shine-${uid}`
  const happy = pose === 'happy'
  return (
    <svg className={className} style={style} viewBox="0 0 220 170" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="30%" r="82%">
          <stop offset="0%" stopColor="#ffb35a" />
          <stop offset="40%" stopColor="#f78b2d" />
          <stop offset="100%" stopColor="#d85f16" />
        </radialGradient>
        <linearGradient id={fin} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7cc9ef" />
          <stop offset="55%" stopColor="#3fa9de" />
          <stop offset="100%" stopColor="#1f7fb8" />
        </linearGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="112" cy="158" rx="52" ry="7" fill="#0d3d66" opacity="0.16" />}
      {/* 尾巴 */}
      <path
        d="M58 86 C 34 62, 14 56, 4 64 C 16 82, 16 96, 4 112 C 16 118, 36 110, 58 98 Z"
        fill={`url(#${fin})`}
      />
      <path d="M52 90 C 36 80, 24 78, 14 82" stroke="#1f7fb8" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.5" />
      {/* 身体 */}
      <ellipse cx="118" cy="92" rx="62" ry="46" fill={`url(#${body})`} />
      {/* 肚皮 */}
      <path d="M86 112 C 104 126, 138 128, 158 112 C 148 132, 100 134, 86 112 Z" fill="#ffe3b8" opacity="0.85" />
      {/* 背鳍 */}
      <path d="M96 52 C 108 30, 134 28, 150 46 C 132 44, 116 46, 96 52 Z" fill={`url(#${fin})`} />
      {/* 胸鳍 */}
      <path d="M108 104 C 96 116, 92 130, 100 136 C 112 128, 118 116, 116 106 Z" fill={`url(#${fin})`} />
      {/* 身上的条纹 */}
      <path d="M96 60 C 90 78, 90 100, 98 116" stroke="#e2711c" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />
      <path d="M124 54 C 118 76, 118 102, 126 118" stroke="#e2711c" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />
      {/* 眼睛 */}
      {happy ? (
        <path d="M152 76 Q 162 66 172 76" stroke="#3a2214" strokeWidth="5" strokeLinecap="round" fill="none" />
      ) : (
        <>
          <circle cx="160" cy="76" r="12" fill="#fff" />
          <circle cx="163" cy="77" r="6" fill="#17202c" />
          <circle cx="165" cy="74" r="2.2" fill="#fff" />
        </>
      )}
      {/* 嘴 */}
      {happy ? (
        <>
          <path d="M178 92 L 212 84 L 182 104 Z" fill="#e2711c" />
          <ellipse cx="184" cy="100" rx="7" ry="4" fill="#ff8f7c" opacity="0.7" />
        </>
      ) : (
        <path d="M178 96 Q 190 100, 198 94" stroke="#b84d10" strokeWidth="4" strokeLinecap="round" fill="none" />
      )}
      {detailed && (
        <>
          <ellipse cx="104" cy="72" rx="14" ry="19" transform="rotate(20 104 72)" fill={`url(#${shine})`} opacity="0.6" />
          <circle cx="176" cy="108" r="7" fill="#ffd69a" opacity="0.5" />
        </>
      )}
    </svg>
  )
}
