import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

/** 清晨初升的小太阳插画：地图预览、认字卡和练环节题面共用；detailed 控制笑脸与晨光细节 */
export function MorningSun({ className, style, detailed = true }: LessonArtProps) {
  const uid = useId().replace(/:/g, '')
  const core = `ss-early-core-${uid}`
  const glow = `ss-early-glow-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 150" aria-hidden focusable="false">
      <defs>
        <radialGradient id={core} cx="38%" cy="32%" r="80%">
          <stop offset="0%" stopColor="#ffef9e" />
          <stop offset="55%" stopColor="#ffcf5e" />
          <stop offset="100%" stopColor="#f6a03a" />
        </radialGradient>
        <radialGradient id={glow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff3b0" opacity="0.9" />
          <stop offset="100%" stopColor="#fff3b0" opacity="0" />
        </radialGradient>
      </defs>
      {detailed && (
        <>
          <circle cx="80" cy="72" r="56" fill={`url(#${glow})`} />
          <g stroke="#ffbd45" strokeWidth="7" strokeLinecap="round">
            <path d="M80 6 L80 22" />
            <path d="M80 122 L80 138" />
            <path d="M14 72 L30 72" />
            <path d="M130 72 L146 72" />
            <path d="M34 26 L45 37" />
            <path d="M116 107 L127 118" />
            <path d="M126 26 L115 37" />
            <path d="M44 107 L33 118" />
          </g>
        </>
      )}
      <circle cx="80" cy="72" r="36" fill={`url(#${core})`} />
      {detailed && (
        <>
          <circle cx="68" cy="68" r="4.5" fill="#5a3616" />
          <circle cx="92" cy="68" r="4.5" fill="#5a3616" />
          <circle cx="69.5" cy="66.5" r="1.5" fill="#fff" />
          <circle cx="93.5" cy="66.5" r="1.5" fill="#fff" />
          <path d="M68 82 Q 80 92 92 82" fill="none" stroke="#5a3616" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="58" cy="76" r="4" fill="#ff9d76" opacity="0.6" />
          <circle cx="102" cy="76" r="4" fill="#ff9d76" opacity="0.6" />
        </>
      )}
    </svg>
  )
}
