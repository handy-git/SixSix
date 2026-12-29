import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 圆滚滚的绿皮西瓜：地图预览、认字卡和练环节题面共用；detailed 控制笑脸与瓜叶细节 */
export function Melon({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-melon-body-${uid}`
  const shade = `ss-melon-shade-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 150" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="32%" r="82%">
          <stop offset="0%" stopColor="#9fe87a" />
          <stop offset="55%" stopColor="#5fb94a" />
          <stop offset="100%" stopColor="#358a2f" />
        </radialGradient>
        <radialGradient id={shade} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2f7d2a" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#2f7d2a" stopOpacity="0" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="80" cy="138" rx="48" ry="6" fill="#2f5a24" opacity="0.18" />}

      {/* 瓜身 */}
      <ellipse cx="80" cy="86" rx="58" ry="46" fill={`url(#${body})`} />
      <ellipse cx="80" cy="86" rx="58" ry="46" fill={`url(#${shade})`} />

      {/* 深绿条纹 */}
      <g fill="none" stroke="#2c7a28" strokeWidth="7" strokeLinecap="round" opacity="0.85">
        <path d="M34 62 C 30 80, 31 96, 38 112" />
        <path d="M58 46 C 55 72, 55 98, 60 122" />
        <path d="M82 42 C 82 70, 82 100, 82 126" />
        <path d="M106 46 C 109 72, 109 98, 104 122" />
        <path d="M130 62 C 134 80, 133 96, 126 112" />
      </g>

      {/* 瓜蒂与瓜叶 */}
      <path d="M80 40 C 79 30, 82 22, 88 16" fill="none" stroke="#4c7a2c" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M88 18 C 100 6, 118 10, 122 22 C 110 30, 96 28, 88 18 Z"
        fill="#6fc24f"
        stroke="#3f9335"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M92 18 C 100 17, 108 18, 116 21" fill="none" stroke="#3f9335" strokeWidth="2.5" strokeLinecap="round" />

      {detailed && (
        <>
          <circle cx="64" cy="84" r="4.5" fill="#3d2812" />
          <circle cx="96" cy="84" r="4.5" fill="#3d2812" />
          <circle cx="65.5" cy="82.5" r="1.5" fill="#fff" />
          <circle cx="97.5" cy="82.5" r="1.5" fill="#fff" />
          <path d="M66 96 Q 80 106, 94 96" fill="none" stroke="#3d2812" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="54" cy="92" r="4" fill="#ff9d76" opacity="0.55" />
          <circle cx="106" cy="92" r="4" fill="#ff9d76" opacity="0.55" />
        </>
      )}
    </svg>
  )
}
