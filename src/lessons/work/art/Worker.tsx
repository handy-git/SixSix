import { useId, type CSSProperties } from 'react'

interface WorkerProps {
  className?: string
  style?: CSSProperties
  /** 是否带高光与投影的完整形象 */
  detailed?: boolean
}

/** 戴黄色安全帽的小工人：笑眯眯站着，是「工」字包的主形象 */
export function Worker({ className, style, detailed = true }: WorkerProps) {
  const uid = useId().replace(/:/g, '')
  const helmet = `ss-work-helmet-${uid}`
  const overall = `ss-work-overall-${uid}`
  const skin = `ss-work-skin-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 128" aria-hidden focusable="false">
      <defs>
        <linearGradient id={helmet} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd95e" />
          <stop offset="100%" stopColor="#f2a91f" />
        </linearGradient>
        <linearGradient id={overall} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6aa9e0" />
          <stop offset="100%" stopColor="#4a86c4" />
        </linearGradient>
        <radialGradient id={skin} cx="40%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ffe6c4" />
          <stop offset="100%" stopColor="#ffc99a" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="60" cy="118" rx="34" ry="7" fill="#3a2410" opacity="0.2" />}
      {/* 身体背带裤 */}
      <path d="M38 72 L82 72 L86 112 L34 112 Z" fill={`url(#${overall})`} stroke="#35689c" strokeWidth="3" />
      <rect x="46" y="72" width="7" height="18" fill="#35689c" opacity="0.55" />
      <rect x="67" y="72" width="7" height="18" fill="#35689c" opacity="0.55" />
      {/* 手臂 */}
      <path d="M38 76 C 28 82, 26 94, 30 102" stroke="#f2794f" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M82 76 C 92 82, 94 94, 90 102" stroke="#f2794f" strokeWidth="10" strokeLinecap="round" fill="none" />
      {/* 双脚 */}
      <rect x="40" y="108" width="16" height="10" rx="4" fill="#8a5a2b" />
      <rect x="64" y="108" width="16" height="10" rx="4" fill="#8a5a2b" />
      {/* 头 */}
      <circle cx="60" cy="46" r="26" fill={`url(#${skin})`} stroke="#e8a877" strokeWidth="2" />
      {/* 安全帽 */}
      <path d="M30 38 C 30 18, 44 10, 60 10 C 76 10, 90 18, 90 38 L86 38 C 84 26, 74 20, 60 20 C 46 20, 36 26, 34 38 Z" fill={`url(#${helmet})`} stroke="#c9822f" strokeWidth="3" />
      <rect x="26" y="36" width="68" height="8" rx="4" fill={`url(#${helmet})`} stroke="#c9822f" strokeWidth="3" />
      <rect x="56" y="10" width="8" height="12" rx="3" fill="#f2a91f" />
      {/* 耳朵 */}
      <circle cx="34" cy="48" r="4" fill="#ffc99a" />
      <circle cx="86" cy="48" r="4" fill="#ffc99a" />
      {/* 脸 */}
      <circle cx="51" cy="46" r="3" fill="#3a2410" />
      <circle cx="69" cy="46" r="3" fill="#3a2410" />
      <ellipse cx="45" cy="54" rx="4.5" ry="3" fill="#ffab86" opacity="0.75" />
      <ellipse cx="75" cy="54" rx="4.5" ry="3" fill="#ffab86" opacity="0.75" />
      <path d="M52 56 C 56 60, 64 60, 68 56" stroke="#3a2410" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  )
}
