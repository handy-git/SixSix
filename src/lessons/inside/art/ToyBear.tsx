import { useId, type CSSProperties } from 'react'

interface ToyBearProps {
  className?: string
  style?: CSSProperties
  detailed?: boolean
}

/** 棕色小熊玩偶：玩环节里放进盒子的小东西之一 */
export function ToyBear({ className, style, detailed = true }: ToyBearProps) {
  const uid = useId().replace(/:/g, '')
  const fur = `ss-inside-bear-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden focusable="false">
      <defs>
        <radialGradient id={fur} cx="36%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#c98a52" />
          <stop offset="55%" stopColor="#a86a35" />
          <stop offset="100%" stopColor="#7d4a20" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="50" cy="90" rx="30" ry="6" fill="#3a2410" opacity="0.2" />}
      {/* 耳朵 */}
      <circle cx="30" cy="26" r="12" fill={`url(#${fur})`} />
      <circle cx="70" cy="26" r="12" fill={`url(#${fur})`} />
      <circle cx="30" cy="26" r="5" fill="#e9b98a" />
      <circle cx="70" cy="26" r="5" fill="#e9b98a" />
      {/* 头和身体 */}
      <circle cx="50" cy="42" r="26" fill={`url(#${fur})`} />
      <ellipse cx="50" cy="76" rx="22" ry="16" fill={`url(#${fur})`} />
      {/* 脸 */}
      <ellipse cx="50" cy="48" rx="13" ry="10" fill="#e9b98a" />
      <circle cx="41" cy="38" r="3" fill="#3a2410" />
      <circle cx="59" cy="38" r="3" fill="#3a2410" />
      <ellipse cx="50" cy="45" rx="4" ry="3" fill="#3a2410" />
      <path d="M50 48 C 48 52, 44 52, 42 50 M50 48 C 52 52, 56 52, 58 50" stroke="#3a2410" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  )
}
