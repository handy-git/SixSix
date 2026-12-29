import { useId, type CSSProperties } from 'react'

interface ButterflyProps {
  className?: string
  style?: CSSProperties
  /** 是否带地面投影和腮红的完整小蝴蝶 */
  detailed?: boolean
}

/** 圆滚滚的小蝴蝶：粉紫翅膀带圆点，棕色小身子和两根触角 */
export function Butterfly({ className, style, detailed = true }: ButterflyProps) {
  const uid = useId().replace(/:/g, '')
  const wing = `ss-five-wing-${uid}`
  const wingBack = `ss-five-wing-back-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 112" aria-hidden focusable="false">
      <defs>
        <linearGradient id={wing} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffc6e0" />
          <stop offset="55%" stopColor="#f794c4" />
          <stop offset="100%" stopColor="#d96aa8" />
        </linearGradient>
        <linearGradient id={wingBack} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c9b6f5" />
          <stop offset="100%" stopColor="#9b78d8" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="104" rx="30" ry="6" fill="#5a3a12" opacity="0.18" />}
      {/* 左翅膀 */}
      <path d="M56 34 C 30 12, 6 22, 8 46 C 10 64, 34 66, 54 56 Z" fill={`url(#${wing})`} />
      <path d="M56 62 C 34 60, 14 72, 18 90 C 22 102, 46 98, 56 82 Z" fill={`url(#${wingBack})`} />
      {/* 右翅膀 */}
      <path d="M64 34 C 90 12, 114 22, 112 46 C 110 64, 86 66, 66 56 Z" fill={`url(#${wing})`} />
      <path d="M64 62 C 86 60, 106 72, 102 90 C 98 102, 74 98, 64 82 Z" fill={`url(#${wingBack})`} />
      {/* 翅膀圆点 */}
      <circle cx="28" cy="42" r="6" fill="#ffe9f4" opacity="0.9" />
      <circle cx="92" cy="42" r="6" fill="#ffe9f4" opacity="0.9" />
      <circle cx="32" cy="78" r="5" fill="#efe6ff" opacity="0.9" />
      <circle cx="88" cy="78" r="5" fill="#efe6ff" opacity="0.9" />
      {/* 身子 */}
      <ellipse cx="60" cy="62" rx="8" ry="26" fill="#6b4a2f" />
      <circle cx="60" cy="32" r="10" fill="#6b4a2f" />
      {/* 眼睛 */}
      <circle cx="56.5" cy="30" r="3" fill="#3a2708" />
      <circle cx="63.5" cy="30" r="3" fill="#3a2708" />
      <circle cx="57.5" cy="29" r="1.1" fill="#ffffff" />
      <circle cx="64.5" cy="29" r="1.1" fill="#ffffff" />
      {/* 触角 */}
      <path d="M56 24 C 50 14, 46 12, 42 10" stroke="#6b4a2f" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M64 24 C 70 14, 74 12, 78 10" stroke="#6b4a2f" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <circle cx="41" cy="9" r="2.6" fill="#6b4a2f" />
      <circle cx="79" cy="9" r="2.6" fill="#6b4a2f" />
      {detailed && <circle cx="48" cy="40" r="4" fill="#ffb27a" opacity="0.5" />}
      {detailed && <circle cx="72" cy="40" r="4" fill="#ffb27a" opacity="0.5" />}
    </svg>
  )
}
