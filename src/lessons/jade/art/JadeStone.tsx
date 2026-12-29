import { useId, type CSSProperties } from 'react'

interface JadeStoneProps {
  className?: string
  style?: CSSProperties
  /** 是否已经磨亮：未磨亮是蒙尘的灰石，磨亮后是温润发亮的玉石 */
  polished?: boolean
  /** 是否带高光与投影的完整立体玉石 */
  detailed?: boolean
}

/** 圆滚滚的玉石小石子：未磨亮时蒙着灰，磨亮后是温润的青绿色玉石 */
export function JadeStone({ className, style, polished = true, detailed = true }: JadeStoneProps) {
  const uid = useId().replace(/:/g, '')
  const jade = `ss-jade-stone-jade-${uid}`
  const rough = `ss-jade-stone-rough-${uid}`
  const shine = `ss-jade-stone-shine-${uid}`

  if (!polished) {
    return (
      <svg className={className} style={style} viewBox="0 0 100 86" aria-hidden focusable="false">
        <defs>
          <radialGradient id={rough} cx="36%" cy="26%" r="82%">
            <stop offset="0%" stopColor="#c9c2b4" />
            <stop offset="45%" stopColor="#9b937f" />
            <stop offset="100%" stopColor="#6b6353" />
          </radialGradient>
        </defs>
        {detailed && <ellipse cx="50" cy="79" rx="34" ry="6" fill="#2c2a26" opacity="0.2" />}
        <path
          d="M13 56 C 7 42, 17 22, 34 16 C 51 8, 73 11, 85 25 C 97 39, 93 61, 79 71 C 63 81, 37 81, 22 71 C 17 67, 15 61, 13 56 Z"
          fill={`url(#${rough})`}
        />
        <path d="M30 27 C 40 19, 54 17, 65 21" stroke="#e7e0d1" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />
        <g fill="#5d5547" opacity="0.55">
          <circle cx="36" cy="52" r="3.2" />
          <circle cx="58" cy="60" r="2.6" />
          <circle cx="66" cy="38" r="2.4" />
        </g>
      </svg>
    )
  }

  return (
    <svg className={className} style={style} viewBox="0 0 100 86" aria-hidden focusable="false">
      <defs>
        <radialGradient id={jade} cx="36%" cy="26%" r="82%">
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
      {detailed && <ellipse cx="50" cy="79" rx="34" ry="6" fill="#2c2a26" opacity="0.2" />}
      <path
        d="M13 56 C 7 42, 17 22, 34 16 C 51 8, 73 11, 85 25 C 97 39, 93 61, 79 71 C 63 81, 37 81, 22 71 C 17 67, 15 61, 13 56 Z"
        fill={`url(#${jade})`}
      />
      <path d="M26 62 C 40 72, 62 72, 76 60 C 66 74, 38 76, 26 62 Z" fill="#9fe6c6" opacity="0.35" />
      {detailed && (
        <>
          <ellipse cx="38" cy="34" rx="13" ry="17" transform="rotate(20 38 34)" fill={`url(#${shine})`} opacity="0.75" />
          <ellipse cx="34" cy="29" rx="4.5" ry="7" transform="rotate(20 34 29)" fill="#fff" opacity="0.85" />
          <circle cx="72" cy="56" r="7" fill="#d7f5e6" opacity="0.3" />
        </>
      )}
    </svg>
  )
}
