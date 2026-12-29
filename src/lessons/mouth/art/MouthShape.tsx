import { useId, type CSSProperties } from 'react'

interface MouthShapeProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光、舌头等细节（地图预览与装饰用完整款） */
  detailed?: boolean
}

/** 方方的小嘴巴：外形像「口」字，红嘴唇、红舌头，认环节与练习题面共用 */
export function MouthShape({ className, style, detailed = true }: MouthShapeProps) {
  const uid = useId().replace(/:/g, '')
  const lip = `ss-mouth-lip-${uid}`
  const inner = `ss-mouth-inner-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden focusable="false">
      <defs>
        <linearGradient id={lip} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff8f8f" />
          <stop offset="55%" stopColor="#f25f63" />
          <stop offset="100%" stopColor="#d9434a" />
        </linearGradient>
        <radialGradient id={inner} cx="50%" cy="38%" r="80%">
          <stop offset="0%" stopColor="#8a2a33" />
          <stop offset="100%" stopColor="#5c1620" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="112" rx="30" ry="6" fill="#5c1620" opacity="0.16" />}
      {/* 嘴唇：方方圆角，呼应「口」字轮廓 */}
      <rect x="16" y="22" width="88" height="76" rx="26" fill={`url(#${lip})`} />
      <rect x="28" y="33" width="64" height="54" rx="17" fill={`url(#${inner})`} />
      {/* 舌头 */}
      <path
        d="M42 72 C 42 60, 52 56, 60 56 C 68 56, 78 60, 78 72 C 78 82, 70 86, 60 86 C 50 86, 42 82, 42 72 Z"
        fill="#ff8f9a"
      />
      <path d="M60 58 L60 84" stroke="#f26a76" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      {detailed && (
        <>
          <ellipse cx="42" cy="40" rx="9" ry="5" transform="rotate(-18 42 40)" fill="#fff" opacity="0.35" />
          <circle cx="84" cy="84" r="4" fill="#ffc2c8" opacity="0.5" />
        </>
      )}
    </svg>
  )
}
