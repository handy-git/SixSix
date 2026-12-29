import { useId, type CSSProperties } from 'react'

interface RacketProps {
  className?: string
  style?: CSSProperties
  detailed?: boolean
}

/** 玩具小球拍：玩环节把皮球打出去时一闪而过 */
export function Racket({ className, style, detailed = true }: RacketProps) {
  const uid = useId().replace(/:/g, '')
  const face = `ss-hit-racket-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 100" aria-hidden focusable="false">
      <defs>
        <linearGradient id={face} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7ec850" />
          <stop offset="100%" stopColor="#4ea239" />
        </linearGradient>
      </defs>
      {/* 拍面 */}
      <ellipse cx="46" cy="42" rx="32" ry="34" fill={`url(#${face})`} stroke="#2f7a28" strokeWidth="3" />
      <ellipse cx="46" cy="42" rx="22" ry="24" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.55" />
      {/* 拍杆 */}
      <path d="M68 66 L104 92" stroke="#b97038" strokeWidth="10" strokeLinecap="round" />
      <path d="M68 66 L104 92" stroke="#8a4c25" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
      {detailed && <circle cx="36" cy="30" r="7" fill="#fff" opacity="0.35" />}
    </svg>
  )
}
