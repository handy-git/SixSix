import { useId, type CSSProperties } from 'react'

interface BasketProps {
  className?: string
  style?: CSSProperties
  /** 篮子里已经收下的羊毛团数量（0–3） */
  puffs?: number
}

/** 装羊毛的小藤篮：剪下的毛团会落进篮里 */
export function Basket({ className, style, puffs = 0 }: BasketProps) {
  const uid = useId().replace(/:/g, '')
  const wicker = `ss-sheep-basket-${uid}`
  const puffsCount = Math.max(0, Math.min(3, puffs))
  return (
    <svg className={className} style={style} viewBox="0 0 150 120" aria-hidden focusable="false">
      <defs>
        <linearGradient id={wicker} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d99a55" />
          <stop offset="100%" stopColor="#a8652c" />
        </linearGradient>
      </defs>
      {/* 篮柄 */}
      <path d="M40 44 C 40 12, 110 12, 110 44" stroke="#8a552c" strokeWidth="8" strokeLinecap="round" fill="none" />
      {/* 篮里的羊毛团 */}
      {puffsCount >= 1 && <circle cx="56" cy="52" r="17" fill="#f3ecd9" />}
      {puffsCount >= 2 && <circle cx="84" cy="48" r="18" fill="#fffdf6" />}
      {puffsCount >= 3 && <circle cx="70" cy="38" r="16" fill="#f3ecd9" />}
      {/* 篮身 */}
      <path d="M26 52 L 124 52 L 112 104 C 108 112, 42 112, 38 104 Z" fill={`url(#${wicker})`} />
      <path d="M26 52 L 124 52" stroke="#7a451d" strokeWidth="6" strokeLinecap="round" />
      <path d="M38 72 H 112 M 35 90 H 115" stroke="#8a552c" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
      <path d="M56 56 L 50 104 M 80 56 L 80 106 M 104 56 L 110 104" stroke="#8a552c" strokeWidth="3.5" strokeLinecap="round" opacity="0.5" />
    </svg>
  )
}
