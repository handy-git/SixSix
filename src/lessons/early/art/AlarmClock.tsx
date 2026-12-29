import type { LessonArtProps } from '@/lessons/types'

/** 清晨小闹钟插画：圆形钟身、两只铃铛和短腿，暖木色 */
export function AlarmClock({ className, style, detailed = true }: LessonArtProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 160 150" aria-hidden focusable="false">
      {/* 两只铃铛 */}
      <ellipse cx="38" cy="34" rx="20" ry="15" fill="#f6a03a" />
      <ellipse cx="122" cy="34" rx="20" ry="15" fill="#f6a03a" />
      <path d="M38 22 Q 38 16 44 16" fill="none" stroke="#c97a1c" strokeWidth="5" strokeLinecap="round" />
      <path d="M122 22 Q 122 16 116 16" fill="none" stroke="#c97a1c" strokeWidth="5" strokeLinecap="round" />
      {/* 钟身 */}
      <circle cx="80" cy="84" r="46" fill="#ffcf5e" stroke="#c97a1c" strokeWidth="6" />
      <circle cx="80" cy="84" r="34" fill="#fff8e6" />
      {/* 钟点 */}
      {detailed && (
        <g fill="#b06f1e">
          <circle cx="80" cy="56" r="3" />
          <circle cx="108" cy="84" r="3" />
          <circle cx="80" cy="112" r="3" />
          <circle cx="52" cy="84" r="3" />
        </g>
      )}
      {/* 指针 */}
      <path d="M80 84 L80 64" stroke="#5a3616" strokeWidth="5" strokeLinecap="round" />
      <path d="M80 84 L96 92" stroke="#5a3616" strokeWidth="5" strokeLinecap="round" />
      <circle cx="80" cy="84" r="4" fill="#5a3616" />
      {/* 腿 */}
      <path d="M54 124 L46 138" stroke="#c97a1c" strokeWidth="6" strokeLinecap="round" />
      <path d="M106 124 L114 138" stroke="#c97a1c" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}
