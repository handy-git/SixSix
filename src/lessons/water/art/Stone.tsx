import { useId, type CSSProperties } from 'react'

interface StoneProps {
  className?: string
  style?: CSSProperties
  detailed?: boolean
}

/** 圆滚滚的小石子：乌鸦喝水玩法里的道具 */
export function Stone({ className, style, detailed = true }: StoneProps) {
  const uid = useId().replace(/:/g, '')
  const rock = `ss-water-stone-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 84" aria-hidden focusable="false">
      <defs>
        <radialGradient id={rock} cx="34%" cy="26%" r="82%">
          <stop offset="0%" stopColor="#e2dfd8" />
          <stop offset="45%" stopColor="#aaa79f" />
          <stop offset="100%" stopColor="#6c6963" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="50" cy="77" rx="34" ry="6" fill="#2c2a26" opacity="0.22" />}
      <path
        d="M14 54 C 8 40, 18 22, 34 16 C 50 8, 72 10, 84 24 C 96 38, 92 60, 78 70 C 62 80, 36 80, 22 70 C 17 66, 15 60, 14 54 Z"
        fill={`url(#${rock})`}
      />
      <path d="M30 26 C 40 18, 54 16, 64 20" stroke="#f1efe9" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.7" />
      <ellipse cx="38" cy="34" rx="7" ry="4" fill="#fff" opacity="0.35" />
    </svg>
  )
}