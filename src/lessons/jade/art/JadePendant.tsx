import { useId, type CSSProperties } from 'react'

interface JadePendantProps {
  className?: string
  style?: CSSProperties
  detailed?: boolean
}

/** 一枚温润的青绿色小玉佩：红绳系着，带高光与绳结，用于选字页和认环节 */
export function JadePendant({ className, style, detailed = true }: JadePendantProps) {
  const uid = useId().replace(/:/g, '')
  const jade = `ss-jade-pendant-jade-${uid}`
  const shine = `ss-jade-pendant-shine-${uid}`

  return (
    <svg className={className} style={style} viewBox="0 0 120 146" aria-hidden focusable="false">
      <defs>
        <radialGradient id={jade} cx="38%" cy="26%" r="84%">
          <stop offset="0%" stopColor="#b7ecd2" />
          <stop offset="30%" stopColor="#6cc9a0" />
          <stop offset="62%" stopColor="#3aa77e" />
          <stop offset="100%" stopColor="#1f7d5c" />
        </radialGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 红绳 */}
      <path d="M44 6 C 46 22, 52 36, 60 48" stroke="#d8403a" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M76 6 C 74 22, 68 36, 60 48" stroke="#d8403a" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="60" cy="50" r="7" fill="#c2312c" stroke="#9c201c" strokeWidth="2" />

      {/* 玉佩主体 */}
      <path
        d="M60 56 C 86 56, 100 74, 100 96 C 100 118, 84 132, 60 132 C 36 132, 20 118, 20 96 C 20 74, 34 56, 60 56 Z"
        fill={`url(#${jade})`}
      />
      <circle cx="60" cy="66" r="6" fill="#1f7d5c" />
      <circle cx="60" cy="66" r="6" fill="none" stroke="#b7ecd2" strokeWidth="1.6" opacity="0.7" />

      {/* 浅雕纹路 */}
      <path d="M38 92 C 48 82, 72 82, 82 92" stroke="#d7f5e6" strokeWidth="3.4" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M44 108 C 54 101, 66 101, 76 108" stroke="#d7f5e6" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.55" />

      {detailed && (
        <>
          <ellipse cx="44" cy="82" rx="11" ry="15" transform="rotate(18 44 82)" fill={`url(#${shine})`} opacity="0.7" />
          <ellipse cx="40" cy="77" rx="3.8" ry="6" transform="rotate(18 40 77)" fill="#fff" opacity="0.85" />
        </>
      )}
    </svg>
  )
}
