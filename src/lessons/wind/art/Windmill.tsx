import { useId, type CSSProperties } from 'react'

interface WindmillProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整风车 */
  detailed?: boolean
}

/** 五彩小风车：四片彩色风叶、金色转轴和木杆，风一吹就转 */
export function Windmill({ className, style, detailed = true }: WindmillProps) {
  const uid = useId().replace(/:/g, '')
  const bladeUp = `ss-wind-blade-up-${uid}`
  const bladeRight = `ss-wind-blade-right-${uid}`
  const bladeDown = `ss-wind-blade-down-${uid}`
  const bladeLeft = `ss-wind-blade-left-${uid}`
  const hub = `ss-wind-hub-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 140 164" aria-hidden focusable="false">
      <defs>
        <linearGradient id={bladeUp} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff8a76" />
          <stop offset="100%" stopColor="#f25546" />
        </linearGradient>
        <linearGradient id={bladeRight} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7cc2f7" />
          <stop offset="100%" stopColor="#3f8fe0" />
        </linearGradient>
        <linearGradient id={bladeDown} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe07a" />
          <stop offset="100%" stopColor="#f6b833" />
        </linearGradient>
        <linearGradient id={bladeLeft} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8fda7c" />
          <stop offset="100%" stopColor="#55b452" />
        </linearGradient>
        <radialGradient id={hub} cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#ffe9a8" />
          <stop offset="55%" stopColor="#ffc53d" />
          <stop offset="100%" stopColor="#e0921a" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="70" cy="156" rx="30" ry="6" fill="#5a2a12" opacity="0.18" />}
      {/* 木杆 */}
      <path d="M66 70 L74 70 L73 152 L67 152 Z" fill="#a86a35" />
      <path d="M68 72 L70 72 L69 150 L67.5 150 Z" fill="#c98a52" opacity="0.8" />
      {/* 四片风叶（单独成组，方便吹风起转） */}
      <g className="ss-wind-blades">
        <path d="M70 62 L49 16 C 55 10, 64 6, 70 6 C 76 6, 85 10, 91 16 Z" fill={`url(#${bladeUp})`} />
        <path d="M70 62 L116 41 C 123 47, 127 55, 127 62 C 127 69, 123 77, 116 83 Z" fill={`url(#${bladeRight})`} />
        <path d="M70 62 L91 108 C 85 114, 76 118, 70 118 C 64 118, 55 114, 49 108 Z" fill={`url(#${bladeDown})`} />
        <path d="M70 62 L24 83 C 17 77, 13 69, 13 62 C 13 55, 17 47, 24 41 Z" fill={`url(#${bladeLeft})`} />
      </g>
      {/* 风叶高光线 */}
      <g stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.45" fill="none">
        <path d="M70 54 L70 16" />
        <path d="M78 62 L118 62" />
        <path d="M70 70 L70 108" />
        <path d="M62 62 L22 62" />
      </g>
      {/* 转轴 */}
      <circle cx="70" cy="62" r="11" fill={`url(#${hub})`} stroke="#c07a14" strokeWidth="2.5" />
      <circle cx="70" cy="62" r="3.4" fill="#8a552c" />
    </svg>
  )
}
