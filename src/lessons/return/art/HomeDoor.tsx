import { useId, type CSSProperties } from 'react'

interface HomeDoorProps {
  className?: string
  style?: CSSProperties
  detailed?: boolean
}

/** 小鸭的家：圆圆的小门藏在小屋中间，外面一个大口、里面一个小口，像「回」字 */
export function HomeDoor({ className, style, detailed = true }: HomeDoorProps) {
  const uid = useId().replace(/:/g, '')
  const wall = `ss-return-home-wall-${uid}`
  const roof = `ss-return-home-roof-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 180 180" aria-hidden focusable="false">
      <defs>
        <linearGradient id={wall} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3d9" />
          <stop offset="100%" stopColor="#f4d9a6" />
        </linearGradient>
        <linearGradient id={roof} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f4685a" />
          <stop offset="100%" stopColor="#c9372f" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="90" cy="168" rx="58" ry="8" fill="#3a2410" opacity="0.2" />}
      {/* 屋顶 */}
      <path d="M22 72 L 90 18 L 158 72 Z" fill={`url(#${roof})`} stroke="#a32822" strokeWidth="3" strokeLinejoin="round" />
      {/* 墙身（大口框） */}
      <rect x="34" y="70" width="112" height="92" rx="10" fill={`url(#${wall})`} stroke="#c99a5b" strokeWidth="3" />
      {/* 圆窗（小口） */}
      <circle cx="90" cy="92" r="14" fill="#9be8fb" stroke="#7a4a24" strokeWidth="3" />
      <path d="M90 78 L 90 106 M 76 92 L 104 92" stroke="#7a4a24" strokeWidth="2.5" />
      {/* 拱形小门 */}
      <path d="M66 162 L 66 124 C 66 108, 114 108, 114 124 L 114 162 Z" fill="#8a5427" stroke="#6b3a16" strokeWidth="3" />
      <circle cx="102" cy="140" r="3.5" fill="#ffe6a8" />
      {/* 墙身高光 */}
      <path d="M44 84 C 54 78, 66 78, 74 84" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.5" />
    </svg>
  )
}
