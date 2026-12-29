import { useId, type CSSProperties } from 'react'

interface FlowerProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整花 */
  detailed?: boolean
  /** 花瓣主色 */
  color?: string
}

/** 一朵盛开的小花：六片圆润花瓣、黄花心、绿茎两片叶，用于认环节插画与选字预览 */
export function Flower({ className, style, detailed = true, color = '#f78fb3' }: FlowerProps) {
  const uid = useId().replace(/:/g, '')
  const petal = `ss-flower-petal-${uid}`
  const center = `ss-flower-center-${uid}`
  const shine = `ss-flower-shine-${uid}`

  return (
    <svg className={className} style={style} viewBox="0 0 120 140" aria-hidden focusable="false">
      <defs>
        <radialGradient id={petal} cx="42%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#ffd2e0" />
          <stop offset="55%" stopColor={color} />
          <stop offset="100%" stopColor="#e05f8c" />
        </radialGradient>
        <radialGradient id={center} cx="42%" cy="34%" r="75%">
          <stop offset="0%" stopColor="#ffe88a" />
          <stop offset="55%" stopColor="#ffc531" />
          <stop offset="100%" stopColor="#e89416" />
        </radialGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {detailed && <ellipse cx="60" cy="133" rx="34" ry="6" fill="#4a3a18" opacity="0.16" />}

      {/* 花茎与两片叶子 */}
      <path d="M60 132 V 72" stroke="#5aa843" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M60 106 C 44 98, 34 98, 26 106 C 36 116, 50 116, 60 106 Z" fill="#69b84f" />
      <path d="M60 118 C 76 110, 86 110, 94 118 C 84 128, 70 128, 60 118 Z" fill="#5aa843" />

      {/* 六片圆润花瓣 */}
      <g fill={`url(#${petal})`}>
        <ellipse cx="60" cy="32" rx="17" ry="24" />
        <ellipse cx="38" cy="48" rx="17" ry="22" transform="rotate(-55 38 48)" />
        <ellipse cx="82" cy="48" rx="17" ry="22" transform="rotate(55 82 48)" />
        <ellipse cx="36" cy="76" rx="16" ry="21" transform="rotate(-122 36 76)" />
        <ellipse cx="84" cy="76" rx="16" ry="21" transform="rotate(122 84 76)" />
        <ellipse cx="60" cy="84" rx="17" ry="19" />
      </g>
      <circle cx="60" cy="58" r="20" fill={`url(#${center})`} />
      <circle cx="60" cy="58" r="20" fill="none" stroke="#d98a12" strokeWidth="2" opacity="0.35" />
      <circle cx="54" cy="52" r="2.6" fill="#a86410" opacity="0.7" />
      <circle cx="66" cy="52" r="2.6" fill="#a86410" opacity="0.7" />
      <circle cx="60" cy="64" r="2.6" fill="#a86410" opacity="0.7" />
      {detailed && (
        <>
          <circle cx="53" cy="47" r="4" fill="#fff" opacity="0.85" />
          <ellipse cx="44" cy="28" rx="7" ry="11" transform="rotate(18 44 28)" fill={`url(#${shine})`} opacity="0.7" />
        </>
      )}
    </svg>
  )
}
