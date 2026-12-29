import { useId, type CSSProperties } from 'react'

interface AskMarkProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整问号 */
  detailed?: boolean
}

/** 圆滚滚的金色小问号：地图预览、认环节与练环节装饰用 */
export function AskMark({ className, style, detailed = true }: AskMarkProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-ask-mark-body-${uid}`
  const shine = `ss-ask-mark-shine-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 140" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="36%" cy="26%" r="82%">
          <stop offset="0%" stopColor="#ffe98a" />
          <stop offset="32%" stopColor="#ffc845" />
          <stop offset="70%" stopColor="#f2a12c" />
          <stop offset="100%" stopColor="#c97416" />
        </radialGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="132" rx="30" ry="5" fill="#5a3a12" opacity="0.18" />}
      {/* 问号上头的弯钩 */}
      <path
        d="M60 12 C 36 12, 20 30, 20 50 C 20 66, 30 76, 43 84 C 52 90, 55 95, 55 103 L 67 103 C 67 95, 70 89, 80 83 C 92 76, 100 65, 100 49 C 100 29, 84 12, 60 12 Z"
        fill={`url(#${body})`}
      />
      {/* 弯钩内侧暗部，让弧度更立体 */}
      <path
        d="M60 24 C 44 24, 34 36, 34 50 C 34 60, 40 66, 49 72 C 55 76, 58 80, 58 86 L 50 86 C 50 80, 47 76, 40 72 C 30 66, 26 58, 26 49 C 26 33, 41 24, 60 24 Z"
        fill="#8a4f10"
        opacity="0.28"
      />
      {detailed && (
        <>
          <ellipse cx="42" cy="40" rx="13" ry="18" transform="rotate(24 42 40)" fill={`url(#${shine})`} opacity="0.7" />
          <circle cx="38" cy="34" r="5" fill="#fff" opacity="0.9" />
        </>
      )}
      {/* 问号下面的点 */}
      <circle cx="60" cy="120" r="13" fill={`url(#${body})`} />
      {detailed && <circle cx="55" cy="115" r="4" fill="#fff" opacity="0.75" />}
    </svg>
  )
}
