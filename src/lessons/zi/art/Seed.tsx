import { useId, type CSSProperties } from 'react'

interface SeedProps {
  className?: string
  style?: CSSProperties
  /** 是否画成已经破土发芽的小苗 */
  sprout?: boolean
  /** 是否带高光与投影的完整立体造型 */
  detailed?: boolean
}

/** 森林识字乐园里的小种子；未浇水时是一粒棕褐色种子，发芽后长出嫩芽和两片叶子 */
export function Seed({ className, style, sprout = false, detailed = true }: SeedProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-zi-seed-${uid}`
  const leaf = `ss-zi-leaf-${uid}`
  const shine = `ss-zi-shine-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 132" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#c98a4e" />
          <stop offset="55%" stopColor="#a96330" />
          <stop offset="100%" stopColor="#7c421c" />
        </radialGradient>
        <linearGradient id={leaf} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a9e86a" />
          <stop offset="55%" stopColor="#67c244" />
          <stop offset="100%" stopColor="#3f912c" />
        </linearGradient>
        <radialGradient id={shine} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="124" rx="36" ry="6" fill="#5a2a12" opacity="0.18" />}

      {sprout ? (
        <>
          {/* 泥土小丘 */}
          <path d="M30 118 C 40 104, 80 104, 90 118 Z" fill="#8a5a2e" />
          <path d="M38 117 C 48 109, 72 109, 82 117 Z" fill="#a06a36" />
          {/* 嫩芽茎 */}
          <path d="M60 112 C 60 92, 60 76, 60 58" stroke="#4f9c35" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M60 112 C 60 92, 60 76, 60 58" stroke="#7cc94f" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.7" />
          {/* 左叶 */}
          <path d="M60 74 C 44 70, 32 58, 30 44 C 46 44, 58 56, 60 74 Z" fill={`url(#${leaf})`} />
          {/* 右叶 */}
          <path d="M60 66 C 76 62, 88 50, 90 36 C 74 36, 62 48, 60 66 Z" fill={`url(#${leaf})`} />
          <path d="M36 48 C 44 56, 52 64, 58 70 M84 40 C 76 48, 68 56, 62 62" stroke="#2f7a24" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.7" />
          {detailed && <ellipse cx="46" cy="52" rx="10" ry="6" transform="rotate(-28 46 52)" fill={`url(#${shine})`} opacity="0.6" />}
        </>
      ) : (
        <>
          {/* 种子本体：微微倾斜的椭圆 */}
          <ellipse cx="60" cy="92" rx="30" ry="34" transform="rotate(12 60 92)" fill={`url(#${body})`} />
          {/* 种子中间的棱线 */}
          <path d="M52 62 C 58 78, 64 98, 70 118" stroke="#6b3714" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.65" />
          <path d="M56 64 C 60 80, 65 98, 69 114" stroke="#c98a4e" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.7" />
          {detailed && (
            <>
              <ellipse cx="48" cy="80" rx="11" ry="16" transform="rotate(18 48 80)" fill={`url(#${shine})`} opacity="0.7" />
              <ellipse cx="45" cy="74" rx="4" ry="7" transform="rotate(18 45 74)" fill="#fff" opacity="0.8" />
            </>
          )}
        </>
      )}
    </svg>
  )
}
