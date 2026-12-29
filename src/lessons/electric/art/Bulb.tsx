import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

interface BulbProps extends LessonArtProps {
  /** 是否点亮（发光、带笑脸细节） */
  lit?: boolean
}

/** 暖黄色小灯泡：地图预览、认字卡、玩环节和练环节题面共用 */
export function Bulb({ className, style, detailed = true, lit = true }: BulbProps) {
  const uid = useId().replace(/:/g, '')
  const glass = `ss-electric-glass-${uid}`
  const glow = `ss-electric-glow-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 140 160" aria-hidden focusable="false">
      <defs>
        <radialGradient id={glass} cx="38%" cy="30%" r="82%">
          <stop offset="0%" stopColor="#fff4c2" />
          <stop offset="55%" stopColor="#ffd76a" />
          <stop offset="100%" stopColor="#f2a53a" />
        </radialGradient>
        <radialGradient id={glow} cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#fff3b0" opacity={lit ? 0.85 : 0.25} />
          <stop offset="100%" stopColor="#fff3b0" opacity="0" />
        </radialGradient>
      </defs>

      {lit && <circle cx="70" cy="66" r="58" fill={`url(#${glow})`} />}

      {/* 玻璃灯泡 */}
      <path
        d="M70 12 C 38 12, 20 38, 20 64 C 20 86, 32 98, 44 112 L 96 112 C 108 98, 120 86, 120 64 C 120 38, 102 12, 70 12 Z"
        fill={`url(#${glass})`}
        stroke="#e0912f"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* 灯丝 */}
      <path
        d="M56 92 C 60 76, 64 76, 70 84 C 76 76, 80 76, 84 92"
        fill="none"
        stroke="#b8641a"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* 螺口底座 */}
      <g fill="#c98a4a" stroke="#9c5f22" strokeWidth="2">
        <rect x="54" y="112" width="32" height="9" rx="3" />
        <rect x="55" y="121" width="30" height="9" rx="3" />
        <rect x="56" y="130" width="28" height="9" rx="3" />
      </g>
      <rect x="60" y="139" width="20" height="8" rx="3" fill="#9c5f22" />

      {detailed && lit && (
        <>
          <circle cx="60" cy="60" r="4.5" fill="#5a3616" />
          <circle cx="80" cy="60" r="4.5" fill="#5a3616" />
          <circle cx="61.5" cy="58.5" r="1.5" fill="#fff" />
          <circle cx="81.5" cy="58.5" r="1.5" fill="#fff" />
          <path d="M61 74 Q 70 82 79 74" fill="none" stroke="#5a3616" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="50" cy="68" r="4" fill="#ff9d76" opacity="0.55" />
          <circle cx="90" cy="68" r="4" fill="#ff9d76" opacity="0.55" />
        </>
      )}

      {/* 玻璃高光 */}
      <ellipse cx="46" cy="40" rx="9" ry="15" transform="rotate(24 46 40)" fill="#fff" opacity="0.55" />
    </svg>
  )
}
