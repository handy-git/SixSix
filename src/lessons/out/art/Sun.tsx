import { useId, type CSSProperties } from 'react'

interface SunProps {
  className?: string
  style?: CSSProperties
  /** detailed=false 时只画轮廓太阳，用于进度圆点和题面小图 */
  detailed?: boolean
}

/** 笑眯眯的暖太阳：地图预览、认环节和玩环节升起的太阳共用 */
export function Sun({ className, style, detailed = true }: SunProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-out-sun-body-${uid}`
  const glow = `ss-out-sun-glow-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 160" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="42%" cy="36%" r="76%">
          <stop offset="0%" stopColor="#ffe98a" />
          <stop offset="55%" stopColor="#ffc93e" />
          <stop offset="100%" stopColor="#f59a1f" />
        </radialGradient>
        <radialGradient id={glow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff3b8" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#fff3b8" stopOpacity="0" />
        </radialGradient>
      </defs>
      {detailed && <circle cx="80" cy="80" r="66" fill={`url(#${glow})`} />}
      <g stroke="#ffb32e" strokeWidth="8" strokeLinecap="round">
        <path d="M80 8 L80 26" />
        <path d="M80 134 L80 152" />
        <path d="M8 80 L26 80" />
        <path d="M134 80 L152 80" />
        <path d="M29 29 L42 42" />
        <path d="M118 118 L131 131" />
        <path d="M131 29 L118 42" />
        <path d="M42 118 L29 131" />
      </g>
      <circle cx="80" cy="80" r="42" fill={`url(#${body})`} />
      {detailed && (
        <>
          <circle cx="66" cy="76" r="4.5" fill="#7a4a12" />
          <circle cx="94" cy="76" r="4.5" fill="#7a4a12" />
          <path d="M68 92 Q 80 102 92 92" fill="none" stroke="#7a4a12" strokeWidth="4" strokeLinecap="round" />
          <circle cx="58" cy="86" r="6" fill="#ff9d8a" opacity="0.65" />
          <circle cx="102" cy="86" r="6" fill="#ff9d8a" opacity="0.65" />
        </>
      )}
    </svg>
  )
}
