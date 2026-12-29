import { useId, type CSSProperties } from 'react'

interface TallBuildingProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整立绘；小图标用 false */
  detailed?: boolean
  /** look：小房子等着堆积木；happy：盖好后屋顶飘起小旗 */
  pose?: 'look' | 'happy'
}

/** 一座等着盖高的小房子：暖木色墙面、三角屋顶，屋顶上空留给堆上去的积木 */
export function TallBuilding({ className, style, detailed = true, pose = 'look' }: TallBuildingProps) {
  const uid = useId().replace(/:/g, '')
  const wall = `ss-tall-wall-${uid}`
  const roof = `ss-tall-roof-${uid}`
  const happy = pose === 'happy'
  return (
    <svg className={className} style={style} viewBox="0 0 240 240" aria-hidden focusable="false">
      <defs>
        <linearGradient id={wall} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff0d2" />
          <stop offset="100%" stopColor="#f2cd96" />
        </linearGradient>
        <linearGradient id={roof} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7a955" />
          <stop offset="100%" stopColor="#e0762a" />
        </linearGradient>
      </defs>

      {detailed && <ellipse cx="120" cy="226" rx="64" ry="8" fill="#5a2a12" opacity="0.18" />}

      {/* 房身 */}
      <rect x="52" y="116" width="136" height="100" rx="10" fill={`url(#${wall})`} stroke="#b87a3a" strokeWidth="3" />
      {/* 屋顶 */}
      <path d="M38 120 L120 56 L202 120 Z" fill={`url(#${roof})`} stroke="#a85a1e" strokeWidth="3" strokeLinejoin="round" />
      <rect x="52" y="112" width="136" height="10" rx="5" fill={`url(#${roof})`} stroke="#a85a1e" strokeWidth="2.5" />

      {/* 门 */}
      <rect x="102" y="158" width="36" height="58" rx="8" fill="#c98a4a" stroke="#8a5420" strokeWidth="2.5" />
      <circle cx="132" cy="188" r="3" fill="#fff3c8" />

      {/* 窗 */}
      <rect x="66" y="140" width="28" height="28" rx="6" fill="#bfe6f7" stroke="#8a5420" strokeWidth="2.5" />
      <path d="M80 140 L80 168 M66 154 L94 154" stroke="#8a5420" strokeWidth="2" />
      <rect x="146" y="140" width="28" height="28" rx="6" fill="#bfe6f7" stroke="#8a5420" strokeWidth="2.5" />
      <path d="M160 140 L160 168 M146 154 L174 154" stroke="#8a5420" strokeWidth="2" />

      {/* 烟囱 */}
      <rect x="166" y="70" width="18" height="30" rx="3" fill="#d99a5c" stroke="#8a5420" strokeWidth="2.5" />

      {/* 盖好后飘起的小旗 */}
      {happy && (
        <g>
          <path d="M120 56 L120 26" stroke="#8a5420" strokeWidth="3" strokeLinecap="round" />
          <path d="M120 28 L150 34 L120 42 Z" fill="#f75c5c" stroke="#b83232" strokeWidth="2" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  )
}
