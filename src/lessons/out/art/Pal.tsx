import type { CSSProperties } from 'react'

interface PalProps {
  className?: string
  style?: CSSProperties
}

/** 躲在山后的小兔子：长耳朵、粉色鼻子 */
export function Bunny({ className, style }: PalProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <g fill="none" stroke="#d9c4a6" strokeWidth="2">
        <path d="M38 44 C 34 18, 40 6, 46 6 C 52 6, 54 20, 52 40 Z" fill="#fbf3e6" />
        <path d="M74 44 C 78 18, 72 6, 66 6 C 60 6, 58 20, 60 40 Z" fill="#fbf3e6" />
        <path d="M42 40 C 41 24, 44 14, 46 14 C 48 14, 49 24, 48 38 Z" fill="#ffd9dc" />
        <path d="M70 40 C 71 24, 68 14, 66 14 C 64 14, 63 24, 64 38 Z" fill="#ffd9dc" />
      </g>
      <ellipse cx="60" cy="80" rx="34" ry="32" fill="#fbf3e6" />
      <ellipse cx="60" cy="92" rx="22" ry="16" fill="#fff" />
      <circle cx="48" cy="74" r="4.5" fill="#5a4632" />
      <circle cx="72" cy="74" r="4.5" fill="#5a4632" />
      <circle cx="49" cy="73" r="1.6" fill="#fff" />
      <circle cx="73" cy="73" r="1.6" fill="#fff" />
      <path d="M56 84 Q 60 88 64 84" fill="none" stroke="#5a4632" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="60" cy="82" rx="4" ry="3" fill="#ff9d9d" />
      <circle cx="40" cy="82" r="5" fill="#ffd0d0" opacity="0.7" />
      <circle cx="80" cy="82" r="5" fill="#ffd0d0" opacity="0.7" />
    </svg>
  )
}

/** 躲在山后的小黄鸟：圆滚滚、橙色小嘴 */
export function Bird({ className, style }: PalProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <path d="M30 62 C 14 56, 8 42, 12 30 C 24 36, 34 44, 40 54 Z" fill="#f2b83d" />
      <circle cx="62" cy="70" r="34" fill="#ffd75e" />
      <circle cx="62" cy="78" r="22" fill="#ffe9a3" />
      <circle cx="52" cy="64" r="4.5" fill="#5a4632" />
      <circle cx="74" cy="64" r="4.5" fill="#5a4632" />
      <circle cx="53" cy="63" r="1.6" fill="#fff" />
      <circle cx="75" cy="63" r="1.6" fill="#fff" />
      <path d="M60 74 L 76 78 L 60 84 Z" fill="#ef8a1c" />
      <path d="M44 96 L 40 108 M52 97 L 52 109 M70 97 L 70 109" stroke="#ef8a1c" strokeWidth="4" strokeLinecap="round" />
      <path d="M84 72 Q 92 76, 88 84" fill="none" stroke="#f2b83d" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

/** 躲在山后的小刺猬：棕色刺背、圆脸 */
export function Hedgehog({ className, style }: PalProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <g fill="#8a5a2c" stroke="#7a4a20" strokeWidth="1.5">
        <path d="M28 78 L 20 58 L 38 66 L 38 46 L 54 60 L 60 40 L 70 58 L 86 46 L 86 66 L 100 60 L 92 80 Z" />
      </g>
      <ellipse cx="58" cy="84" rx="30" ry="24" fill="#c98d4e" />
      <circle cx="86" cy="82" r="18" fill="#e8b984" />
      <circle cx="80" cy="78" r="4" fill="#5a4632" />
      <path d="M96 84 L 104 88 L 96 92 Z" fill="#5a4632" />
      <path d="M80 92 Q 86 96 92 92" fill="none" stroke="#5a4632" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="76" cy="90" r="5" fill="#ffc9a8" opacity="0.7" />
      <path d="M30 96 L 26 106 M40 98 L 38 108" stroke="#7a4a20" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}
