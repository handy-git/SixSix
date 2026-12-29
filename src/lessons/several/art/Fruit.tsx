import type { CSSProperties } from 'react'

export type FruitKind = 'apple' | 'pear' | 'peach'

interface FruitProps {
  className?: string
  style?: CSSProperties
  /** 是否带投影与高光的完整造型 */
  detailed?: boolean
  /** 果子种类 */
  kind?: FruitKind
}

/** 桌上的小果子：红苹果 / 黄梨 / 粉桃子，圆润暖色系 */
export function Fruit({ className, style, detailed = true, kind = 'apple' }: FruitProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden focusable="false">
      {detailed && <ellipse cx="50" cy="90" rx="30" ry="6" fill="#5a2a12" opacity="0.18" />}
      {kind === 'apple' && (
        <g>
          <path d="M50 34 C 42 24, 24 26, 20 42 C 16 60, 30 86, 50 86 C 70 86, 84 60, 80 42 C 76 26, 58 24, 50 34 Z" fill="#ef5b4d" />
          <path d="M28 44 C 26 58, 34 74, 46 78 C 34 74, 24 60, 28 44 Z" fill="#ffffff" opacity="0.18" />
          <path d="M50 34 C 50 26, 52 20, 56 16" stroke="#7a4a22" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M56 18 C 64 10, 74 12, 76 18 C 70 22, 60 22, 56 18 Z" fill="#6fbf4a" />
        </g>
      )}
      {kind === 'pear' && (
        <g>
          <path d="M50 30 C 38 30, 34 42, 38 52 C 28 60, 28 80, 50 82 C 72 80, 72 60, 62 52 C 66 42, 62 30, 50 30 Z" fill="#ecc94b" />
          <path d="M36 56 C 32 66, 38 76, 48 78 C 38 76, 30 66, 36 56 Z" fill="#ffffff" opacity="0.18" />
          <path d="M50 30 C 50 24, 52 19, 55 15" stroke="#7a4a22" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M55 17 C 62 10, 71 12, 73 17 C 67 21, 59 21, 55 17 Z" fill="#6fbf4a" />
        </g>
      )}
      {kind === 'peach' && (
        <g>
          <path d="M50 30 C 34 26, 22 40, 26 58 C 30 78, 46 86, 50 86 C 54 86, 70 78, 74 58 C 78 40, 66 26, 50 30 Z" fill="#f79a86" />
          <path d="M50 32 C 48 48, 48 66, 50 84" stroke="#e0705f" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.6" />
          <path d="M30 54 C 28 64, 34 74, 44 78 C 34 75, 26 64, 30 54 Z" fill="#ffffff" opacity="0.18" />
          <path d="M50 30 C 50 24, 52 19, 55 15" stroke="#7a4a22" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M55 17 C 62 10, 71 12, 73 17 C 67 21, 59 21, 55 17 Z" fill="#6fbf4a" />
        </g>
      )}
    </svg>
  )
}
