import { useId, type CSSProperties } from 'react'

interface WaterDropProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整水滴 */
  detailed?: boolean
}

/** 蓝汪汪的小水滴：地图预览、结果页与装饰用 */
export function WaterDrop({ className, style, detailed = true }: WaterDropProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-water-drop-body-${uid}`
  const shine = `ss-water-drop-shine-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 140" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="36%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#9fe8ff" />
          <stop offset="35%" stopColor="#4fc3f7" />
          <stop offset="75%" stopColor="#2196dd" />
          <stop offset="100%" stopColor="#1168b0" />
        </radialGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="131" rx="34" ry="6" fill="#0d3d66" opacity="0.18" />}
      <path
        d="M60 8 C 60 8, 104 56, 104 88 C 104 112, 84 128, 60 128 C 36 128, 16 112, 16 88 C 16 56, 60 8, 60 8 Z"
        fill={`url(#${body})`}
      />
      {detailed && (
        <>
          <ellipse cx="44" cy="76" rx="12" ry="19" transform="rotate(28 44 76)" fill={`url(#${shine})`} opacity="0.7" />
          <circle cx="40" cy="68" r="5" fill="#fff" opacity="0.9" />
          <circle cx="82" cy="102" r="7" fill="#bfefff" opacity="0.4" />
        </>
      )}
    </svg>
  )
}