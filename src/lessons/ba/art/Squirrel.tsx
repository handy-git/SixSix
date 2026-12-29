import { useId, type CSSProperties } from 'react'

interface SquirrelProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光、腮红和地面投影的完整小松鼠 */
  detailed?: boolean
}

/** 抱着坚果的小松鼠：栗色身体、翘起来的大尾巴，地图预览与题面装饰用 */
export function Squirrel({ className, style, detailed = true }: SquirrelProps) {
  const uid = useId().replace(/:/g, '')
  const tail = `ss-ba-squirrel-tail-${uid}`
  const body = `ss-ba-squirrel-body-${uid}`
  const belly = `ss-ba-squirrel-belly-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 140 130" aria-hidden focusable="false">
      <defs>
        <linearGradient id={tail} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e89a52" />
          <stop offset="55%" stopColor="#c96a2e" />
          <stop offset="100%" stopColor="#a84a1e" />
        </linearGradient>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b96a35" />
          <stop offset="100%" stopColor="#8a441c" />
        </linearGradient>
        <linearGradient id={belly} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe9c8" />
          <stop offset="100%" stopColor="#f7c98a" />
        </linearGradient>
      </defs>

      {detailed && <ellipse cx="70" cy="120" rx="42" ry="6" fill="#5a3a12" opacity="0.18" />}

      {/* 大尾巴：从身后翘到头顶 */}
      <path
        d="M34 96 C 8 72, 12 30, 44 16 C 70 6, 92 24, 90 48 C 88 70, 66 82, 52 92 C 46 96, 38 100, 34 96 Z"
        fill={`url(#${tail})`}
      />
      <path
        d="M30 84 C 22 62, 30 34, 50 24 C 66 17, 80 28, 78 46"
        fill="none"
        stroke="#f4bd82"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* 身体 */}
      <ellipse cx="78" cy="88" rx="30" ry="30" fill={`url(#${body})`} />
      <ellipse cx="80" cy="96" rx="19" ry="19" fill={`url(#${belly})`} />

      {/* 头 */}
      <circle cx="84" cy="46" r="24" fill={`url(#${body})`} />
      {/* 耳朵 */}
      <path d="M70 30 L 66 14 L 80 24 Z" fill="#8a441c" />
      <path d="M96 28 L 102 12 L 106 30 Z" fill="#8a441c" />
      {/* 脸颊 */}
      <ellipse cx="76" cy="54" rx="10" ry="7" fill={`url(#${belly})`} />

      {/* 眼睛 */}
      <circle cx="88" cy="42" r="7" fill="#ffffff" />
      <circle cx="90" cy="43" r="4" fill="#3a2708" />
      <circle cx="91.5" cy="41.5" r="1.4" fill="#ffffff" />
      {/* 鼻子与嘴 */}
      <circle cx="102" cy="50" r="2.6" fill="#5a2c10" />
      <path d="M100 56 Q 96 60, 92 56" stroke="#5a2c10" strokeWidth="2" strokeLinecap="round" fill="none" />

      {detailed && <circle cx="72" cy="50" r="4.5" fill="#ff9a6a" opacity="0.5" />}

      {/* 小爪子 */}
      <path d="M66 96 L 60 110 M 66 96 L 72 110" stroke="#6b3414" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  )
}
