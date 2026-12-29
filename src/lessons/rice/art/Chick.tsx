import { useId, type CSSProperties } from 'react'

interface ChickProps {
  className?: string
  style?: CSSProperties
  /** look：低头等米；happy：啄到米后眯眼开心 */
  pose?: 'look' | 'happy'
}

/** 小黄鸡：圆滚滚的身子，橙色小嘴和脚，等着啄地上的米粒 */
export function Chick({ className, style, pose = 'look' }: ChickProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-rice-chick-${uid}`
  const happy = pose === 'happy'
  return (
    <svg className={className} style={style} viewBox="0 0 200 180" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="26%" r="86%">
          <stop offset="0%" stopColor="#ffe98a" />
          <stop offset="55%" stopColor="#ffd23f" />
          <stop offset="100%" stopColor="#f2a91e" />
        </radialGradient>
      </defs>
      {/* 脚 */}
      <g stroke="#f29a24" strokeWidth="7" strokeLinecap="round" fill="none">
        <path d="M84 140 L 82 162 M 82 162 L 66 164 M 82 162 L 98 164" />
        <path d="M116 140 L 118 162 M 118 162 L 102 164 M 118 162 L 134 164" />
      </g>
      {/* 尾羽 */}
      <path d="M44 108 C 22 102, 10 86, 8 68 C 28 72, 46 82, 56 96 Z" fill="#f2a91e" />
      {/* 身体 */}
      <ellipse cx="100" cy="100" rx="62" ry="54" fill={`url(#${body})`} />
      <ellipse cx="94" cy="116" rx="42" ry="30" fill="#ffdf66" opacity="0.55" />
      {/* 翅膀 */}
      <path d="M70 86 C 92 74, 120 80, 132 100 C 122 122, 90 130, 66 116 C 58 104, 60 92, 70 86 Z" fill="#f2a91e" />
      <path d="M80 96 C 96 90, 112 94, 122 104" stroke="#e8961a" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
      {/* 头顶小撮毛 */}
      <path d="M96 44 C 92 32, 102 26, 110 32 C 106 36, 104 40, 104 46 Z" fill="#f2a91e" />
      {/* 眼睛 */}
      {happy ? (
        <path d="M118 76 Q 128 66 138 76" stroke="#5a3620" strokeWidth="5" strokeLinecap="round" fill="none" />
      ) : (
        <>
          <circle cx="126" cy="76" r="11" fill="#fff" />
          <circle cx="130" cy="77" r="5.5" fill="#3a2214" />
          <circle cx="132" cy="74" r="2" fill="#fff" />
        </>
      )}
      {/* 嘴 */}
      {happy ? (
        <>
          <path d="M148 78 L 184 72 L 152 90 Z" fill="#ff9a24" />
          <path d="M152 90 L 182 100 L 150 100 Z" fill="#e07f16" />
        </>
      ) : (
        <path d="M148 74 L 186 84 L 150 94 Z" fill="#ff9a24" />
      )}
      {happy && <ellipse cx="128" cy="92" rx="8" ry="5" fill="#ff9a8a" opacity="0.5" />}
    </svg>
  )
}
