import type { CSSProperties } from 'react'

interface FruitBowlProps {
  className?: string
  style?: CSSProperties
  /** 是否带投影与高光的完整造型 */
  detailed?: boolean
}

/** 装着三颗小果子的木碗：认环节插画与地图预览用 */
export function FruitBowl({ className, style, detailed = true }: FruitBowlProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 160 150" aria-hidden focusable="false">
      {detailed && <ellipse cx="80" cy="138" rx="58" ry="9" fill="#3a2410" opacity="0.22" />}
      {/* 碗里的果子 */}
      <g>
        {/* 苹果 */}
        <path d="M44 62 C 38 52, 26 54, 23 66 C 20 80, 31 96, 44 96 C 57 96, 68 80, 65 66 C 62 54, 50 52, 44 62 Z" fill="#ef5b4d" />
        <path d="M44 62 C 44 56, 46 52, 49 49" stroke="#7a4a22" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M49 50 C 55 44, 63 45, 64 50 C 59 53, 52 53, 49 50 Z" fill="#6fbf4a" />
        {/* 梨 */}
        <path d="M80 40 C 70 40, 67 50, 70 58 C 62 65, 62 82, 80 84 C 98 82, 98 65, 90 58 C 93 50, 90 40, 80 40 Z" fill="#ecc94b" />
        <path d="M80 40 C 80 35, 82 31, 85 28" stroke="#7a4a22" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M85 29 C 91 24, 98 25, 99 29 C 94 32, 88 32, 85 29 Z" fill="#6fbf4a" />
        {/* 桃子 */}
        <path d="M116 62 C 104 58, 96 68, 99 82 C 102 96, 114 100, 116 100 C 118 100, 130 96, 133 82 C 136 68, 128 58, 116 62 Z" fill="#f79a86" />
        <path d="M116 64 C 115 76, 115 88, 116 99" stroke="#e0705f" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
      </g>
      {/* 碗身 */}
      <path d="M18 84 L142 84 L132 126 C128 138, 110 142, 80 142 C50 142, 32 138, 28 126 Z" fill="#b9783a" stroke="#8a552c" strokeWidth="3" />
      <path d="M18 84 L142 84 L138 96 L22 96 Z" fill="#d99a58" />
      <path d="M38 104 C 52 112, 70 114, 88 110" stroke="#e8b77c" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.55" />
    </svg>
  )
}
