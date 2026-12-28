import { useId, type CSSProperties } from 'react'

interface CrowProps {
  className?: string
  style?: CSSProperties
  /** look：盯着瓶子等水；happy：喝到水后眯眼张嘴 */
  pose?: 'look' | 'happy'
}

/** 故事主角小黑乌鸦：侧身朝右，橙色的嘴和脚 */
export function Crow({ className, style, pose = 'look' }: CrowProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-water-crow-body-${uid}`
  const beak = `ss-water-crow-beak-${uid}`
  const happy = pose === 'happy'
  return (
    <svg className={className} style={style} viewBox="0 0 220 190" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="36%" cy="26%" r="84%">
          <stop offset="0%" stopColor="#4d5f78" />
          <stop offset="45%" stopColor="#2e3b4e" />
          <stop offset="100%" stopColor="#171f2c" />
        </radialGradient>
        <linearGradient id={beak} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffc04d" />
          <stop offset="100%" stopColor="#ef8a1c" />
        </linearGradient>
      </defs>
      {/* 脚 */}
      <g stroke="#f29a24" strokeWidth="7" strokeLinecap="round" fill="none">
        <path d="M92 152 L 88 178 M 88 178 L 70 180 M 88 178 L 108 180" />
        <path d="M124 152 L 122 178 M 122 178 L 104 180 M 122 178 L 142 180" />
      </g>
      {/* 尾巴 */}
      <path d="M70 118 C 38 112, 14 96, 4 76 C 28 78, 56 86, 78 98 Z" fill="#1b2432" />
      <path d="M66 128 C 36 128, 12 120, -2 108 C 22 104, 52 106, 76 114 Z" fill="#222d3d" />
      {/* 身体 */}
      <ellipse cx="104" cy="108" rx="62" ry="54" fill={`url(#${body})`} />
      <ellipse cx="98" cy="124" rx="44" ry="32" fill="#3c4d64" opacity="0.55" />
      {/* 翅膀 */}
      <path d="M74 92 C 96 78, 128 82, 144 102 C 134 128, 96 140, 66 124 C 58 112, 62 100, 74 92 Z" fill="#1d2735" />
      <path d="M86 102 C 102 96, 120 100, 132 110" stroke="#4a5d78" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
      {/* 头 */}
      <circle cx="142" cy="62" r="40" fill={`url(#${body})`} />
      <path d="M134 24 C 128 10, 142 4, 152 14 C 146 18, 142 22, 142 28 Z" fill="#2a3648" />
      {/* 眼睛 */}
      {happy ? (
        <path d="M144 56 Q 154 46 164 56" stroke="#f4fbff" strokeWidth="5" strokeLinecap="round" fill="none" />
      ) : (
        <>
          <circle cx="154" cy="56" r="12" fill="#fff" />
          <circle cx="158" cy="57" r="6" fill="#17202c" />
          <circle cx="160" cy="54" r="2.2" fill="#fff" />
        </>
      )}
      {/* 嘴 */}
      {happy ? (
        <>
          <path d="M176 62 L 214 54 L 182 74 Z" fill={`url(#${beak})`} />
          <path d="M180 74 L 210 84 L 178 84 Z" fill="#e07f16" />
        </>
      ) : (
        <path d="M176 58 L 216 68 L 178 78 Z" fill={`url(#${beak})`} />
      )}
      {happy && <ellipse cx="146" cy="76" rx="8" ry="5" fill="#ff9a8a" opacity="0.5" />}
    </svg>
  )
}