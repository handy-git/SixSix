import { useId, type CSSProperties } from 'react'

interface DeBagProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整立体书包 */
  detailed?: boolean
}

/** 森林识字乐园的立体小书包：暖黄包身、翻盖与前袋，配小挂件 */
export function DeBag({ className, style, detailed = true }: DeBagProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-de-bag-body-${uid}`
  const flap = `ss-de-bag-flap-${uid}`
  const pocket = `ss-de-bag-pocket-${uid}`
  const shine = `ss-de-bag-shine-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 132" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="36%" cy="26%" r="84%">
          <stop offset="0%" stopColor="#ffd97a" />
          <stop offset="30%" stopColor="#f7b93c" />
          <stop offset="64%" stopColor="#e59a1e" />
          <stop offset="100%" stopColor="#a86610" />
        </radialGradient>
        <linearGradient id={flap} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffcf5e" />
          <stop offset="100%" stopColor="#e8961c" />
        </linearGradient>
        <linearGradient id={pocket} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8a93f" />
          <stop offset="100%" stopColor="#d97f16" />
        </linearGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="125" rx="38" ry="6" fill="#5a2a12" opacity="0.18" />}
      {/* 背带 */}
      <path d="M34 26 C 30 12, 40 6, 48 10 L 48 22 C 42 20, 38 22, 36 28 Z" fill="#7c4a1d" />
      <path d="M86 26 C 90 12, 80 6, 72 10 L 72 22 C 78 20, 82 22, 84 28 Z" fill="#7c4a1d" />
      {/* 包身 */}
      <path
        d="M28 30 C 28 22, 38 18, 60 18 C 82 18, 92 22, 92 30 L 96 96 C 97 112, 84 120, 60 120 C 36 120, 23 112, 24 96 Z"
        fill={`url(#${body})`}
      />
      {/* 翻盖 */}
      <path d="M28 30 C 34 22, 46 20, 60 20 C 74 20, 86 22, 92 30 L 90 50 C 78 58, 42 58, 30 50 Z" fill={`url(#${flap})`} />
      <path d="M30 50 C 42 58, 78 58, 90 50 L 90 55 C 78 63, 42 63, 30 55 Z" fill="#c97712" opacity="0.55" />
      {/* 前袋 */}
      <path d="M38 76 C 42 72, 78 72, 82 76 L 83 102 C 82 110, 72 113, 60 113 C 48 113, 38 110, 37 102 Z" fill={`url(#${pocket})`} />
      <path d="M38 76 C 42 72, 78 72, 82 76 L 82 82 C 76 87, 44 87, 38 82 Z" fill="#b96a0e" opacity="0.5" />
      {/* 拉链扣 */}
      <circle cx="60" cy="52" r="5" fill="#8a4c18" />
      <circle cx="60" cy="52" r="2.2" fill="#ffd97a" />
      {/* 小挂件：红苹果 */}
      <path d="M86 84 C 90 80, 96 84, 95 91 C 94 98, 88 102, 85 99 C 82 102, 76 98, 75 91 C 74 84, 81 80, 86 84 Z" fill="#f7403a" />
      <path d="M86 83 C 86 79, 88 76, 90 74" stroke="#7b4a22" strokeWidth="2" strokeLinecap="round" fill="none" />
      {detailed && (
        <>
          <ellipse cx="42" cy="40" rx="13" ry="18" transform="rotate(20 42 40)" fill={`url(#${shine})`} opacity="0.7" />
          <ellipse cx="39" cy="35" rx="4.5" ry="7" transform="rotate(20 39 35)" fill="#fff" opacity="0.85" />
        </>
      )}
    </svg>
  )
}
