import { useId, type CSSProperties } from 'react'

interface BerryProps {
  className?: string
  style?: CSSProperties
}

/** 小红果子：玩环节喂给小河马的食物，圆润带小叶子 */
export function Berry({ className, style }: BerryProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-mouth-berry-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="36%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ff9d9d" />
          <stop offset="45%" stopColor="#f25f63" />
          <stop offset="100%" stopColor="#cf3a44" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="58" r="34" fill={`url(#${body})`} />
      {/* 叶子 */}
      <path d="M50 26 C 54 12, 68 8, 78 14 C 72 26, 60 30, 50 26 Z" fill="#57a538" />
      <path d="M50 26 C 44 14, 32 12, 24 18 C 30 28, 42 30, 50 26 Z" fill="#6cbf47" />
      <path d="M50 26 L50 14" stroke="#4c8a2e" strokeWidth="4" strokeLinecap="round" />
      {/* 高光 */}
      <ellipse cx="38" cy="48" rx="9" ry="13" transform="rotate(24 38 48)" fill="#fff" opacity="0.42" />
      <circle cx="66" cy="70" r="6" fill="#b52a35" opacity="0.5" />
    </svg>
  )
}
