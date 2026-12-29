import { useId, type CSSProperties } from 'react'

interface TigerKingProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整立绘；小图标用 false */
  detailed?: boolean
  /** look：端坐着等宝石；happy：戴冠后眯眼咧嘴笑 */
  pose?: 'look' | 'happy'
}

/** 森林里的老虎大王：正面端坐，橙色皮毛配深纹，头戴金色王冠底座 */
export function TigerKing({ className, style, detailed = true, pose = 'look' }: TigerKingProps) {
  const uid = useId().replace(/:/g, '')
  const fur = `ss-king-fur-${uid}`
  const cream = `ss-king-cream-${uid}`
  const crown = `ss-king-crown-${uid}`
  const happy = pose === 'happy'
  return (
    <svg className={className} style={style} viewBox="0 0 240 240" aria-hidden focusable="false">
      <defs>
        <radialGradient id={fur} cx="38%" cy="26%" r="86%">
          <stop offset="0%" stopColor="#ffb45a" />
          <stop offset="45%" stopColor="#f78d2e" />
          <stop offset="100%" stopColor="#d96912" />
        </radialGradient>
        <linearGradient id={cream} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3dd" />
          <stop offset="100%" stopColor="#f6d6a8" />
        </linearGradient>
        <linearGradient id={crown} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe071" />
          <stop offset="55%" stopColor="#f6b92e" />
          <stop offset="100%" stopColor="#d98f14" />
        </linearGradient>
      </defs>

      {detailed && <ellipse cx="120" cy="226" rx="62" ry="8" fill="#5a2a12" opacity="0.18" />}

      {/* 身体 */}
      <ellipse cx="120" cy="172" rx="64" ry="50" fill={`url(#${fur})`} />
      <ellipse cx="120" cy="186" rx="40" ry="30" fill={`url(#${cream})`} />
      {/* 前爪 */}
      <ellipse cx="92" cy="214" rx="18" ry="11" fill={`url(#${fur})`} />
      <ellipse cx="148" cy="214" rx="18" ry="11" fill={`url(#${fur})`} />
      <path d="M86 210 L92 218 M100 210 L96 218" stroke="#b8540f" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M140 210 L146 218 M154 210 L150 218" stroke="#b8540f" strokeWidth="2.4" strokeLinecap="round" />

      {/* 尾巴 */}
      <path d="M176 178 C 204 176, 210 154, 198 140" stroke="#d96912" strokeWidth="11" strokeLinecap="round" fill="none" />
      <circle cx="198" cy="140" r="8" fill="#8a3d0c" />

      {/* 耳朵 */}
      <circle cx="80" cy="54" r="18" fill={`url(#${fur})`} />
      <circle cx="160" cy="54" r="18" fill={`url(#${fur})`} />
      <circle cx="80" cy="56" r="9" fill="#ffd9a6" />
      <circle cx="160" cy="56" r="9" fill="#ffd9a6" />

      {/* 头 */}
      <circle cx="120" cy="96" r="54" fill={`url(#${fur})`} />

      {/* 额头与脸颊深纹 */}
      <g stroke="#8a3d0c" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M120 58 L120 70" />
        <path d="M106 62 L108 72" />
        <path d="M134 62 L132 72" />
        <path d="M66 92 L78 96" />
        <path d="M66 112 L78 110" />
        <path d="M174 92 L162 96" />
        <path d="M174 112 L162 110" />
      </g>

      {/* 嘴部绒毛 */}
      <ellipse cx="120" cy="116" rx="28" ry="19" fill={`url(#${cream})`} />

      {/* 眼睛 */}
      {happy ? (
        <g stroke="#5a2a12" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M92 94 Q102 86 112 94" />
          <path d="M128 94 Q138 86 148 94" />
        </g>
      ) : (
        <>
          <circle cx="102" cy="92" r="11" fill="#fff" />
          <circle cx="138" cy="92" r="11" fill="#fff" />
          <circle cx="104" cy="93" r="5.5" fill="#2c1808" />
          <circle cx="136" cy="93" r="5.5" fill="#2c1808" />
          <circle cx="106" cy="90" r="2" fill="#fff" />
          <circle cx="138" cy="90" r="2" fill="#fff" />
        </>
      )}

      {/* 鼻子与嘴 */}
      <path d="M114 108 Q120 104 126 108 Q124 115 120 115 Q116 115 114 108 Z" fill="#8a3d0c" />
      {happy ? (
        <path d="M106 120 Q120 132 134 120 Q120 126 106 120 Z" fill="#8a3d0c" />
      ) : (
        <path d="M120 115 L120 120 M120 120 Q112 126 106 121 M120 120 Q128 126 134 121" stroke="#8a3d0c" strokeWidth="3" strokeLinecap="round" fill="none" />
      )}
      <ellipse cx="100" cy="118" rx="7" ry="4" fill="#ff9a6a" opacity="0.4" />
      <ellipse cx="140" cy="118" rx="7" ry="4" fill="#ff9a6a" opacity="0.4" />

      {/* 胡须 */}
      <g stroke="#7a3a10" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7">
        <path d="M84 108 L62 104" />
        <path d="M84 116 L62 118" />
        <path d="M156 108 L178 104" />
        <path d="M156 116 L178 118" />
      </g>

      {/* 王冠底座（三个宝石空位） */}
      <g>
        <path
          d="M84 56 L88 30 L104 44 L120 24 L136 44 L152 30 L156 56 Z"
          fill={`url(#${crown})`}
          stroke="#b87a10"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <rect x="84" y="52" width="72" height="10" rx="4" fill={`url(#${crown})`} stroke="#b87a10" strokeWidth="2.5" />
        <circle cx="96" cy="40" r="6" fill="#fff3c8" opacity="0.55" />
        <circle cx="120" cy="32" r="6" fill="#fff3c8" opacity="0.55" />
        <circle cx="144" cy="40" r="6" fill="#fff3c8" opacity="0.55" />
      </g>
    </svg>
  )
}
