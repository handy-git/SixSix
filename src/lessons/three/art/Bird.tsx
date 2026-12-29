import { useId, type CSSProperties } from 'react'

interface BirdProps {
  className?: string
  style?: CSSProperties
  /** 是否带眼睛高光、腮红和地面投影的完整小鸟 */
  detailed?: boolean
  /** 朝向：look 朝右，happy 眯眼张嘴 */
  pose?: 'look' | 'happy'
}

/** 圆滚滚的小黄鸟：黄身子、蓝翅膀、橙色小嘴和小脚 */
export function Bird({ className, style, detailed = true, pose = 'look' }: BirdProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-three-bird-body-${uid}`
  const wing = `ss-three-bird-wing-${uid}`
  const happy = pose === 'happy'
  return (
    <svg className={className} style={style} viewBox="0 0 120 112" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="36%" cy="28%" r="84%">
          <stop offset="0%" stopColor="#ffe98a" />
          <stop offset="45%" stopColor="#ffd04e" />
          <stop offset="100%" stopColor="#ee9f22" />
        </radialGradient>
        <linearGradient id={wing} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8ec9f6" />
          <stop offset="100%" stopColor="#3f83c8" />
        </linearGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="104" rx="30" ry="6" fill="#5a3a12" opacity="0.18" />}
      {/* 尾巴 */}
      <path d="M26 62 C 8 56, 2 44, 4 32 C 18 36, 30 42, 40 52 Z" fill="#f0a626" />
      <path d="M24 72 C 8 70, 0 62, -2 52 C 14 52, 28 56, 38 62 Z" fill="#dd8f18" />
      {/* 身体 */}
      <ellipse cx="62" cy="64" rx="40" ry="36" fill={`url(#${body})`} />
      <ellipse cx="58" cy="76" rx="28" ry="20" fill="#ffe9a8" opacity="0.6" />
      {/* 翅膀 */}
      <path d="M52 58 C 36 56, 26 66, 30 80 C 38 90, 54 88, 62 76 C 64 68, 60 60, 52 58 Z" fill={`url(#${wing})`} />
      <path d="M38 76 C 44 72, 54 72, 60 76" stroke="#2f6cab" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.7" />
      {/* 脚 */}
      <g stroke="#f29a24" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M52 96 L 50 106 M 50 106 L 40 108 M 50 106 L 60 108" />
        <path d="M72 96 L 72 106 M 72 106 L 62 108 M 72 106 L 82 108" />
      </g>
      {/* 眼睛 */}
      {happy ? (
        <path d="M70 36 Q 76 30, 82 36" stroke="#5a3a12" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      ) : (
        <>
          <circle cx="74" cy="36" r="7.5" fill="#ffffff" />
          <circle cx="76" cy="37" r="4.2" fill="#3a2708" />
          <circle cx="77.5" cy="35.5" r="1.5" fill="#ffffff" />
        </>
      )}
      {/* 嘴 */}
      {happy ? (
        <path d="M84 46 Q 92 52, 84 58 Q 78 52, 84 46 Z" fill="#ef8a1c" />
      ) : (
        <path d="M84 42 L 100 48 L 84 54 Z" fill="#ef8a1c" />
      )}
      {detailed && <circle cx="64" cy="48" r="5" fill="#ffb27a" opacity="0.55" />}
    </svg>
  )
}
