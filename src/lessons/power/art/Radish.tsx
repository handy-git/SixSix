import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 大红萝卜插画：地图预览、认字卡、计数器和练环节题面共用；detailed 控制笑脸细节 */
export function Radish({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const root = `ss-power-radish-root-${uid}`
  const leaf = `ss-power-radish-leaf-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 150" aria-hidden focusable="false">
      <defs>
        <linearGradient id={root} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff7a6d" />
          <stop offset="55%" stopColor="#ef4a3d" />
          <stop offset="100%" stopColor="#c92f26" />
        </linearGradient>
        <linearGradient id={leaf} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fd96a" />
          <stop offset="100%" stopColor="#4ea344" />
        </linearGradient>
      </defs>
      {/* 叶子 */}
      <g fill={`url(#${leaf})`} stroke="#3f8a38" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M80 44 C 62 34, 54 20, 58 6 C 72 14, 78 26, 80 40 Z" />
        <path d="M80 42 C 80 26, 86 12, 96 4 C 100 20, 94 34, 82 44 Z" />
        <path d="M80 46 C 70 42, 62 34, 60 22 C 72 26, 78 34, 80 44 Z" />
      </g>
      {/* 萝卜根 */}
      <path
        d="M48 58 C 48 40, 112 40, 112 58 C 112 86, 100 116, 82 136 C 80 139, 76 139, 74 136 C 56 116, 48 86, 48 58 Z"
        fill={`url(#${root})`}
        stroke="#b82820"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* 高光 */}
      <path d="M58 60 C 58 52, 66 48, 72 50 C 66 58, 62 72, 60 88 C 57 78, 57 68, 58 60 Z" fill="#ffffff" opacity="0.5" />
      {/* 根须 */}
      <g stroke="#b82820" strokeWidth="2.5" strokeLinecap="round" fill="none">
        <path d="M78 132 L 76 144" />
        <path d="M84 132 L 86 142" />
      </g>
      {detailed && (
        <>
          {/* 眼睛 */}
          <circle cx="68" cy="76" r="4.5" fill="#5a2a1c" />
          <circle cx="92" cy="76" r="4.5" fill="#5a2a1c" />
          <circle cx="69.5" cy="74.5" r="1.6" fill="#fff" />
          <circle cx="93.5" cy="74.5" r="1.6" fill="#fff" />
          {/* 嘴 */}
          <path d="M70 88 Q 80 96, 90 88" fill="none" stroke="#5a2a1c" strokeWidth="3" strokeLinecap="round" />
          {/* 腮红 */}
          <circle cx="60" cy="86" r="4" fill="#ff9d76" opacity="0.6" />
          <circle cx="100" cy="86" r="4" fill="#ff9d76" opacity="0.6" />
        </>
      )}
    </svg>
  )
}
