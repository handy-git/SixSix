import type { CSSProperties } from 'react'

interface PalProps {
  className?: string
  style?: CSSProperties
}

/** 玩环节角色与物品：小兔、小猫、小鸡；胡萝卜、小鱼、小虫，各成一对 */

export function Bunny({ className, style }: PalProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <ellipse cx="60" cy="110" rx="34" ry="6" fill="#5a2a12" opacity="0.16" />
      <path d="M42 44 C 36 16, 42 6, 50 6 C 58 6, 60 20, 58 42 Z" fill="#fff4e8" stroke="#e8cbb2" strokeWidth="2" />
      <path d="M78 44 C 84 16, 78 6, 70 6 C 62 6, 60 20, 62 42 Z" fill="#fff4e8" stroke="#e8cbb2" strokeWidth="2" />
      <path d="M45 38 C 42 22, 45 14, 49 13 C 53 13, 54 24, 53 38 Z" fill="#ffb6c2" />
      <path d="M75 38 C 78 22, 75 14, 71 13 C 67 13, 66 24, 67 38 Z" fill="#ffb6c2" />
      <ellipse cx="60" cy="76" rx="34" ry="30" fill="#fff4e8" stroke="#e8cbb2" strokeWidth="2" />
      <circle cx="48" cy="70" r="4" fill="#3a2214" />
      <circle cx="72" cy="70" r="4" fill="#3a2214" />
      <circle cx="49.5" cy="68.5" r="1.3" fill="#fff" />
      <circle cx="73.5" cy="68.5" r="1.3" fill="#fff" />
      <path d="M57 80 Q 60 83 63 80 Q 60 86 57 80 Z" fill="#ff9aaa" />
      <path d="M60 83 Q 56 88, 50 86 M60 83 Q 64 88, 70 86" stroke="#d9a888" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <circle cx="42" cy="80" r="5" fill="#ffd2da" opacity="0.8" />
      <circle cx="78" cy="80" r="5" fill="#ffd2da" opacity="0.8" />
    </svg>
  )
}

export function Cat({ className, style }: PalProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <ellipse cx="60" cy="110" rx="34" ry="6" fill="#5a2a12" opacity="0.16" />
      <path d="M32 44 L 38 18 L 56 34 Z" fill="#f6a13c" stroke="#d9831f" strokeWidth="2" strokeLinejoin="round" />
      <path d="M88 44 L 82 18 L 64 34 Z" fill="#f6a13c" stroke="#d9831f" strokeWidth="2" strokeLinejoin="round" />
      <path d="M38 38 L 41 26 L 50 34 Z" fill="#ffd2a6" />
      <path d="M82 38 L 79 26 L 70 34 Z" fill="#ffd2a6" />
      <ellipse cx="60" cy="76" rx="34" ry="30" fill="#f6a13c" stroke="#d9831f" strokeWidth="2" />
      <ellipse cx="60" cy="86" rx="18" ry="14" fill="#ffe9c9" />
      <circle cx="48" cy="70" r="4" fill="#3a2214" />
      <circle cx="72" cy="70" r="4" fill="#3a2214" />
      <circle cx="49.5" cy="68.5" r="1.3" fill="#fff" />
      <circle cx="73.5" cy="68.5" r="1.3" fill="#fff" />
      <path d="M56 80 L 64 80 L 60 85 Z" fill="#e86a6a" />
      <path d="M60 85 Q 56 90, 50 88 M60 85 Q 64 90, 70 88" stroke="#c97a3a" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M30 74 L 16 70 M30 80 L 16 82 M90 74 L 104 70 M90 80 L 104 82" stroke="#c97a3a" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function Chick({ className, style }: PalProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <ellipse cx="60" cy="110" rx="30" ry="6" fill="#5a2a12" opacity="0.16" />
      <ellipse cx="60" cy="74" rx="32" ry="32" fill="#ffd94a" stroke="#eab520" strokeWidth="2" />
      <circle cx="49" cy="68" r="4" fill="#3a2214" />
      <circle cx="71" cy="68" r="4" fill="#3a2214" />
      <circle cx="50.5" cy="66.5" r="1.3" fill="#fff" />
      <circle cx="72.5" cy="66.5" r="1.3" fill="#fff" />
      <path d="M54 80 L 66 80 L 60 88 Z" fill="#f28a1c" stroke="#d97610" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M40 44 C 46 38, 54 38, 58 44 M62 44 C 66 38, 74 38, 80 44" stroke="#eab520" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M50 104 L 50 112 M70 104 L 70 112" stroke="#f28a1c" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function Carrot({ className, style }: PalProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <ellipse cx="60" cy="108" rx="26" ry="5" fill="#5a2a12" opacity="0.16" />
      <path d="M56 34 C 50 18, 54 10, 60 8 C 66 10, 70 18, 64 34 Z" fill="#5fbe3c" />
      <path d="M60 34 C 60 16, 66 8, 74 10 C 76 18, 70 28, 64 36 Z" fill="#3c8f2c" />
      <path d="M60 34 C 58 16, 52 10, 46 12 C 46 20, 52 28, 56 36 Z" fill="#7cc94f" />
      <path d="M42 44 C 52 36, 68 36, 78 44 C 74 72, 66 96, 60 106 C 54 96, 46 72, 42 44 Z" fill="#f7842a" stroke="#d96a14" strokeWidth="2" />
      <path d="M50 58 L 62 55 M52 74 L 64 71 M55 88 L 63 86" stroke="#d96a14" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

export function Fish({ className, style }: PalProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <ellipse cx="58" cy="108" rx="30" ry="5" fill="#5a2a12" opacity="0.16" />
      <path d="M82 60 L 104 44 L 100 60 L 104 76 Z" fill="#ff8a5c" stroke="#d96a14" strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="56" cy="60" rx="30" ry="22" fill="#ff9a5c" stroke="#d96a14" strokeWidth="2" />
      <path d="M50 40 C 54 32, 66 32, 70 40 Z" fill="#ff7a40" />
      <circle cx="44" cy="56" r="4" fill="#3a2214" />
      <circle cx="45.5" cy="54.5" r="1.3" fill="#fff" />
      <path d="M38 66 Q 44 70, 50 66" stroke="#d96a14" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M60 60 L 66 60 M58 68 L 64 68" stroke="#ffc9a8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function Worm({ className, style }: PalProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <ellipse cx="60" cy="106" rx="30" ry="5" fill="#5a2a12" opacity="0.16" />
      <path
        d="M30 84 C 30 66, 46 62, 54 70 C 62 78, 76 74, 82 62 C 86 54, 96 56, 98 66"
        stroke="#7cc94f"
        strokeWidth="16"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M30 84 C 30 66, 46 62, 54 70 C 62 78, 76 74, 82 62 C 86 54, 96 56, 98 66"
        stroke="#5fbe3c"
        strokeWidth="16"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="2 18"
      />
      <circle cx="98" cy="66" r="13" fill="#8ed14e" stroke="#5fbe3c" strokeWidth="2" />
      <circle cx="101" cy="62" r="3.4" fill="#3a2214" />
      <circle cx="102" cy="61" r="1.1" fill="#fff" />
      <path d="M94 72 Q 98 75, 102 72" stroke="#3f9335" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  )
}
