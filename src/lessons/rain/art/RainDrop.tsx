import { useId, type CSSProperties } from 'react'

interface RainDropProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整雨滴 */
  detailed?: boolean
}

/** 一滴圆头尖尾的小雨点：地图预览、结果页与装饰用 */
export function RainDrop({ className, style, detailed = true }: RainDropProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-rain-drop-body-${uid}`
  const shine = `ss-rain-drop-shine-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 100 130" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#b9ecff" />
          <stop offset="40%" stopColor="#5ecbf7" />
          <stop offset="80%" stopColor="#2b9fe6" />
          <stop offset="100%" stopColor="#1574bd" />
        </radialGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="50" cy="121" rx="26" ry="5" fill="#0d3d66" opacity="0.16" />}
      <path
        d="M50 6 C 50 6, 86 48, 86 78 C 86 100, 69 116, 50 116 C 31 116, 14 100, 14 78 C 14 48, 50 6, 50 6 Z"
        fill={`url(#${body})`}
        stroke="#1f86cf"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {detailed && (
        <>
          <ellipse cx="39" cy="70" rx="10" ry="16" transform="rotate(26 39 70)" fill={`url(#${shine})`} opacity="0.75" />
          <circle cx="36" cy="62" r="4" fill="#fff" opacity="0.9" />
        </>
      )}
    </svg>
  )
}
