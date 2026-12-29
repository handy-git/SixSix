import { useId, type CSSProperties } from 'react'

interface TreeProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整大树 */
  detailed?: boolean
}

/** 圆冠阔叶大树：地图预览、认环节与练环节题面共用 */
export function Tree({ className, style, detailed = true }: TreeProps) {
  const uid = useId().replace(/:/g, '')
  const crown = `ss-wood-tree-crown-${uid}`
  const trunk = `ss-wood-tree-trunk-${uid}`
  const shine = `ss-wood-tree-shine-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 200 220" aria-hidden focusable="false">
      <defs>
        <radialGradient id={crown} cx="38%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#8edb5a" />
          <stop offset="45%" stopColor="#5cb83c" />
          <stop offset="100%" stopColor="#3c8a2a" />
        </radialGradient>
        <linearGradient id={trunk} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b97a42" />
          <stop offset="50%" stopColor="#8f5729" />
          <stop offset="100%" stopColor="#653a1b" />
        </linearGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="100" cy="208" rx="52" ry="8" fill="#1e3a14" opacity="0.18" />}
      {/* 树干与枝桠 */}
      <path
        d="M88 208 L 86 132 Q 85 116 96 110 L 100 104 L 104 110 Q 115 116 114 132 L 112 208 Z"
        fill={`url(#${trunk})`}
      />
      <path d="M90 140 L 66 116" stroke="#8f5729" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M110 140 L 134 116" stroke="#7a4822" strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* 树冠 */}
      <circle cx="100" cy="72" r="58" fill={`url(#${crown})`} />
      <circle cx="56" cy="96" r="36" fill={`url(#${crown})`} />
      <circle cx="144" cy="96" r="36" fill={`url(#${crown})`} />
      {detailed && (
        <>
          <ellipse cx="78" cy="58" rx="24" ry="15" fill={`url(#${shine})`} transform="rotate(-18 78 58)" />
          <circle cx="62" cy="88" r="6" fill="#b7ec8a" opacity="0.7" />
          <circle cx="138" cy="82" r="5" fill="#b7ec8a" opacity="0.6" />
        </>
      )}
    </svg>
  )
}
