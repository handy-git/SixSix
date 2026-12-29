import { useId, type CSSProperties } from 'react'

interface OpenFlowerProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整花 */
  detailed?: boolean
  /** true 为盛开的花，false 为合上的花苞 */
  open?: boolean
}

/** 暖色系小花：花苞合上时是粉色尖蕾，点开后五片花瓣向四周盛开 */
export function OpenFlower({ className, style, detailed = true, open = true }: OpenFlowerProps) {
  const uid = useId().replace(/:/g, '')
  const petal = `ss-open-flower-petal-${uid}`
  const center = `ss-open-flower-center-${uid}`
  const bud = `ss-open-flower-bud-${uid}`
  const shine = `ss-open-flower-shine-${uid}`

  return (
    <svg className={className} style={style} viewBox="0 0 120 140" aria-hidden focusable="false">
      <defs>
        <radialGradient id={petal} cx="42%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ffc2d6" />
          <stop offset="45%" stopColor="#f78fb3" />
          <stop offset="100%" stopColor="#e45f8d" />
        </radialGradient>
        <radialGradient id={center} cx="42%" cy="34%" r="75%">
          <stop offset="0%" stopColor="#ffe88a" />
          <stop offset="55%" stopColor="#ffc531" />
          <stop offset="100%" stopColor="#e89416" />
        </radialGradient>
        <linearGradient id={bud} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f9a6c4" />
          <stop offset="100%" stopColor="#d95b87" />
        </linearGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {detailed && <ellipse cx="60" cy="133" rx="34" ry="6" fill="#4a3a18" opacity="0.16" />}

      {/* 花茎与两片叶子 */}
      <path d="M60 132 V 74" stroke="#5aa843" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M60 104 C 44 96, 34 96, 26 104 C 36 114, 50 114, 60 104 Z" fill="#69b84f" />
      <path d="M60 118 C 76 110, 86 110, 94 118 C 84 128, 70 128, 60 118 Z" fill="#5aa843" />

      {open ? (
        <g>
          <g fill={`url(#${petal})`}>
            <ellipse cx="60" cy="34" rx="17" ry="24" />
            <ellipse cx="36" cy="52" rx="17" ry="22" transform="rotate(-58 36 52)" />
            <ellipse cx="84" cy="52" rx="17" ry="22" transform="rotate(58 84 52)" />
            <ellipse cx="43" cy="80" rx="16" ry="21" transform="rotate(-126 43 80)" />
            <ellipse cx="77" cy="80" rx="16" ry="21" transform="rotate(126 77 80)" />
          </g>
          <circle cx="60" cy="58" r="20" fill={`url(#${center})`} />
          <circle cx="60" cy="58" r="20" fill="none" stroke="#d98a12" strokeWidth="2" opacity="0.35" />
          {detailed && (
            <>
              <circle cx="53" cy="51" r="4" fill="#fff" opacity="0.85" />
              <ellipse cx="44" cy="30" rx="7" ry="11" transform="rotate(18 44 30)" fill={`url(#${shine})`} opacity="0.7" />
            </>
          )}
        </g>
      ) : (
        <g>
          <path
            d="M60 20 C 76 34, 82 52, 76 68 C 72 78, 66 82, 60 82 C 54 82, 48 78, 44 68 C 38 52, 44 34, 60 20 Z"
            fill={`url(#${bud})`}
          />
          <path d="M60 20 C 66 36, 66 60, 60 82" stroke="#c94f7a" strokeWidth="2.4" fill="none" opacity="0.55" />
          <path d="M60 82 C 50 74, 44 74, 38 80 C 46 88, 56 88, 60 82 Z" fill="#5aa843" />
          <path d="M60 82 C 70 74, 76 74, 82 80 C 74 88, 64 88, 60 82 Z" fill="#4f9a3c" />
          {detailed && (
            <ellipse cx="50" cy="40" rx="6" ry="12" transform="rotate(14 50 40)" fill={`url(#${shine})`} opacity="0.7" />
          )}
        </g>
      )}
    </svg>
  )
}
