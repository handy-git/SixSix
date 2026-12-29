import { useId, type CSSProperties } from 'react'

interface HorseProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整小马 */
  detailed?: boolean
  /** look：朝右看；happy：跑到终点眯眼张嘴笑 */
  pose?: 'look' | 'happy'
}

/** 暖棕色的小木马：侧身朝右，鬃毛深棕，配红色鞍毯；地图预览、认环节与玩环节共用 */
export function Horse({ className, style, detailed = true, pose = 'look' }: HorseProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-horse-body-${uid}`
  const mane = `ss-horse-mane-${uid}`
  const happy = pose === 'happy'
  return (
    <svg className={className} style={style} viewBox="0 0 240 200" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="28%" r="84%">
          <stop offset="0%" stopColor="#d99a5e" />
          <stop offset="45%" stopColor="#b97a45" />
          <stop offset="100%" stopColor="#8a5427" />
        </radialGradient>
        <linearGradient id={mane} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7a4a28" />
          <stop offset="100%" stopColor="#543117" />
        </linearGradient>
      </defs>

      {detailed && <ellipse cx="118" cy="184" rx="66" ry="7" fill="#2c2a16" opacity="0.18" />}

      {/* 尾巴 */}
      <path
        d="M58 108 C 34 100, 18 78, 14 56 C 30 64, 46 78, 60 92 Z"
        fill={`url(#${mane})`}
      />
      <path
        d="M56 120 C 32 118, 16 104, 8 86 C 26 90, 44 100, 60 110 Z"
        fill="#63391f"
      />

      {/* 后腿 */}
      <g fill={`url(#${body})`}>
        <path d="M80 126 L 74 176 L 88 176 L 94 128 Z" />
        <path d="M102 128 L 100 176 L 114 176 L 116 130 Z" />
      </g>
      {/* 前腿 */}
      <g fill={`url(#${body})`}>
        <path d="M148 128 L 150 176 L 164 176 L 162 130 Z" />
        <path d="M168 126 L 176 176 L 190 176 L 182 128 Z" />
      </g>
      {/* 蹄子 */}
      <g fill="#4a2f1d">
        <rect x="72" y="172" width="18" height="9" rx="3" />
        <rect x="98" y="172" width="18" height="9" rx="3" />
        <rect x="148" y="172" width="18" height="9" rx="3" />
        <rect x="174" y="172" width="18" height="9" rx="3" />
      </g>

      {/* 身体 */}
      <ellipse cx="118" cy="112" rx="62" ry="38" fill={`url(#${body})`} />
      <ellipse cx="104" cy="126" rx="42" ry="24" fill="#c98a52" opacity="0.5" />

      {/* 鞍毯 */}
      <path d="M92 84 L 142 84 L 136 118 L 98 118 Z" fill="#e8614f" />
      <path d="M92 84 L 142 84 L 140 94 L 94 94 Z" fill="#f48573" />
      <circle cx="117" cy="102" r="8" fill="#ffe9a8" />

      {/* 脖子 */}
      <path d="M150 92 C 152 66, 162 46, 178 38 L 196 52 C 184 62, 178 80, 176 100 Z" fill={`url(#${body})`} />

      {/* 鬃毛 */}
      <path
        d="M158 62 C 160 44, 170 30, 184 22 C 178 34, 176 48, 176 64 C 170 58, 164 58, 158 62 Z"
        fill={`url(#${mane})`}
      />
      <path d="M166 40 C 170 28, 178 20, 188 14 C 182 26, 180 34, 180 44 Z" fill="#543117" />

      {/* 头 */}
      <circle cx="186" cy="52" r="26" fill={`url(#${body})`} />
      {/* 耳朵 */}
      <path d="M176 30 L 172 12 L 186 24 Z" fill={`url(#${body})`} />
      <path d="M190 28 L 194 10 L 202 26 Z" fill={`url(#${body})`} />
      {/* 口鼻 */}
      <ellipse cx="204" cy="60" rx="14" ry="11" fill="#dca36b" />
      <circle cx="210" cy="58" r="2.6" fill="#4a2f1d" />

      {/* 眼睛 */}
      {happy ? (
        <path d="M182 48 Q 188 42, 194 48" stroke="#2c1c10" strokeWidth="4" strokeLinecap="round" fill="none" />
      ) : (
        <>
          <circle cx="188" cy="48" r="7" fill="#fff" />
          <circle cx="190" cy="49" r="3.6" fill="#2c1c10" />
          <circle cx="191.5" cy="47" r="1.4" fill="#fff" />
        </>
      )}
      {/* 笑嘴 */}
      {happy && <path d="M198 68 Q 204 74, 212 68" stroke="#7a4422" strokeWidth="3" strokeLinecap="round" fill="none" />}
      <ellipse cx="196" cy="60" rx="5" ry="3.4" fill="#ffb199" opacity="0.45" />
    </svg>
  )
}
