import type { CSSProperties } from 'react'

interface FlagProps {
  className?: string
  style?: CSSProperties
  /** 彩旗颜色 */
  tone?: string
  /** 是否已展开飘起；未展开时是收拢的小三角 */
  open?: boolean
}

/** 儿童节派对的三角小彩旗：未点开时收拢，点开后展开飘起 */
export function Flag({ className, style, tone = '#ff6b8a', open = false }: FlagProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 80 92" aria-hidden focusable="false">
      {/* 挂绳 */}
      <path d="M6 6 L 74 6" stroke="#8a552c" strokeWidth="4" strokeLinecap="round" fill="none" />
      {open ? (
        <>
          <path d="M16 8 L 64 8 L 40 84 Z" fill={tone} />
          <path d="M16 8 L 40 8 L 40 84 Z" fill="#ffffff" opacity="0.18" />
          <circle cx="40" cy="34" r="6" fill="#fff" opacity="0.55" />
          <circle cx="40" cy="56" r="4" fill="#fff" opacity="0.4" />
        </>
      ) : (
        <>
          <path d="M33 8 L 47 8 L 40 62 Z" fill={tone} opacity="0.55" />
          <path d="M33 8 L 40 8 L 40 62 Z" fill="#ffffff" opacity="0.14" />
        </>
      )}
    </svg>
  )
}
