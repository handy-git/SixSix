import { useId, type CSSProperties } from 'react'

interface RainDropProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整雨滴 */
  detailed?: boolean
}

/** 往下落的小雨滴：地图预览、认字卡和练环节题面共用 */
export function RainDrop({ className, style, detailed = true }: RainDropProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-down-drop-body-${uid}`
  const shine = `ss-down-drop-shine-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 140" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#b8efff" />
          <stop offset="38%" stopColor="#6ccff5" />
          <stop offset="78%" stopColor="#2f9fdd" />
          <stop offset="100%" stopColor="#1570ad" />
        </radialGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="132" rx="32" ry="6" fill="#0d3d66" opacity="0.16" />}
      <path
        d="M60 6 C 60 6, 106 58, 106 90 C 106 114, 85 130, 60 130 C 35 130, 14 114, 14 90 C 14 58, 60 6, 60 6 Z"
        fill={`url(#${body})`}
      />
      {detailed && (
        <>
          <ellipse cx="44" cy="78" rx="11" ry="18" transform="rotate(26 44 78)" fill={`url(#${shine})`} opacity="0.72" />
          <circle cx="40" cy="70" r="5" fill="#fff" opacity="0.9" />
          <circle cx="82" cy="104" r="7" fill="#cdf1ff" opacity="0.4" />
        </>
      )}
    </svg>
  )
}
