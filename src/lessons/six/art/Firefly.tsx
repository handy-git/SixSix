import { useId } from 'react'
import type { CSSProperties } from 'react'

interface FireflyProps {
  className?: string
  style?: CSSProperties
  lit?: boolean
}

/** 小萤火虫：没点亮时是灰绿色小虫，点亮后腹部透出暖黄色光 */
export function Firefly({ className, style, lit = false }: FireflyProps) {
  const uid = useId().replace(/:/g, '')
  const glow = `ss-six-fly-glow-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <defs>
        <radialGradient id={glow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff6b0" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#fff6b0" stopOpacity="0" />
        </radialGradient>
      </defs>
      {lit && <circle cx="60" cy="72" r="34" fill={`url(#${glow})`} />}
      <ellipse cx="46" cy="52" rx="18" ry="12" fill="#e8f3f0" opacity="0.8" transform="rotate(-28 46 52)" />
      <ellipse cx="74" cy="52" rx="18" ry="12" fill="#e8f3f0" opacity="0.8" transform="rotate(28 74 52)" />
      <ellipse cx="60" cy="74" rx="22" ry="26" fill={lit ? '#ffd95a' : '#7f9a7a'} />
      <path d="M42 70 Q 60 78 78 70" fill="none" stroke={lit ? '#e8921f' : '#5f7a5c'} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <circle cx="60" cy="42" r="13" fill="#5f4a36" />
      <circle cx="56" cy="41" r="2.2" fill="#fff" />
      <circle cx="64" cy="41" r="2.2" fill="#fff" />
      <path d="M54 33 Q 50 26 44 23" fill="none" stroke="#5f4a36" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M66 33 Q 70 26 76 23" fill="none" stroke="#5f4a36" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}
