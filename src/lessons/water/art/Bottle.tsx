import type { CSSProperties } from 'react'

interface BottleProps {
  className?: string
  style?: CSSProperties
  /** 水位 0–1，从瓶底开始算 */
  level?: number
}

/** 透明的玻璃瓶：里面可以控制水位，乌鸦喝水玩法的核心道具 */
export function Bottle({ className, style, level = 0.5 }: BottleProps) {
  const pct = Math.round(Math.min(1, Math.max(0, level)) * 100)
  return (
    <div className={className ? `ss-water-bottle ${className}` : 'ss-water-bottle'} style={style} aria-hidden>
      <div className="ss-water-bottle-body">
        <div className="ss-water-bottle-water" style={{ height: `${pct}%` }}>
          <i />
          <i />
          <i />
        </div>
      </div>
      <svg className="ss-water-bottle-glass" viewBox="0 0 160 260" aria-hidden focusable="false">
        <path
          d="M58 78 C 40 86, 24 102, 22 132 V 226 C 22 242, 34 250, 50 250 H 110 C 126 250, 138 242, 138 226 V 132 C 136 102, 120 86, 102 78 Z"
          fill="#ffffff"
          fillOpacity="0.24"
          stroke="#8ec7dd"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path d="M58 78 V 42 H 102 V 78" fill="#ffffff" fillOpacity="0.22" stroke="#8ec7dd" strokeWidth="5" strokeLinejoin="round" />
        <rect x="48" y="26" width="64" height="16" rx="8" fill="#e3f6ff" stroke="#8ec7dd" strokeWidth="4.5" />
        <path d="M38 122 C 38 106, 44 94, 56 86" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.75" />
        <path d="M128 144 C 130 176, 130 200, 128 224" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.45" />
      </svg>
    </div>
  )
}