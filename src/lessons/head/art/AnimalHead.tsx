import { useId, type CSSProperties } from 'react'

interface AnimalHeadProps {
  className?: string
  style?: CSSProperties
  /** 0 棕小熊 · 1 白兔 · 2 小黄鸭，三种配色共用一张脸型 */
  variant?: 0 | 1 | 2
  /** 是否带投影与绒毛高光的完整造型 */
  detailed?: boolean
}

const TONES = [
  { fur: '#c98a52', ear: '#b8743f', inner: '#f7b8b0', cheek: '#f2a08a' },
  { fur: '#f6efdd', ear: '#e7d8b8', inner: '#f7b8b0', cheek: '#f5b6a4' },
  { fur: '#f5c94c', ear: '#e8b73a', inner: '#f7b8b0', cheek: '#f2a08a' },
] as const

/** 圆乎乎的小动物脑袋：头顶一撮小头发，点一下就会点点头 */
export function AnimalHead({ className, style, variant = 0, detailed = true }: AnimalHeadProps) {
  const uid = useId().replace(/:/g, '')
  const fur = `ss-head-fur-${uid}`
  const tone = TONES[variant] ?? TONES[0]
  return (
    <svg className={className} style={style} viewBox="0 0 160 160" aria-hidden focusable="false">
      <defs>
        <radialGradient id={fur} cx="38%" cy="28%" r="86%">
          <stop offset="0%" stopColor="#fff7e8" />
          <stop offset="55%" stopColor={tone.fur} />
          <stop offset="100%" stopColor={tone.ear} />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="80" cy="150" rx="46" ry="8" fill="#3a2a14" opacity="0.16" />}
      {/* 耳朵 */}
      <ellipse cx="36" cy="62" rx="17" ry="13" fill={tone.ear} transform="rotate(-28 36 62)" />
      <ellipse cx="124" cy="62" rx="17" ry="13" fill={tone.ear} transform="rotate(28 124 62)" />
      <ellipse cx="39" cy="63" rx="8.5" ry="6" fill={tone.inner} transform="rotate(-28 39 63)" />
      <ellipse cx="121" cy="63" rx="8.5" ry="6" fill={tone.inner} transform="rotate(28 121 63)" />
      {/* 脑袋 */}
      <circle cx="80" cy="92" r="48" fill={`url(#${fur})`} />
      {/* 头顶一撮小头发 */}
      <g stroke={tone.ear} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M68 48 C 66 36, 72 30, 78 26" />
        <path d="M80 46 C 80 34, 84 28, 90 24" />
        <path d="M92 48 C 94 38, 92 32, 88 28" />
      </g>
      {detailed && (
        <ellipse cx="62" cy="74" rx="12" ry="8" fill="#fff" opacity="0.35" transform="rotate(-20 62 74)" />
      )}
      {/* 眼睛 */}
      <circle cx="64" cy="90" r="6.5" fill="#3a2414" />
      <circle cx="96" cy="90" r="6.5" fill="#3a2414" />
      <circle cx="66" cy="88" r="2.2" fill="#fff" />
      <circle cx="98" cy="88" r="2.2" fill="#fff" />
      {/* 腮红和嘴巴 */}
      <ellipse cx="54" cy="104" rx="7" ry="4.5" fill={tone.cheek} opacity="0.6" />
      <ellipse cx="106" cy="104" rx="7" ry="4.5" fill={tone.cheek} opacity="0.6" />
      <path d="M73 108 Q 80 115, 87 108" stroke="#7a4a26" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </svg>
  )
}
