import { useId, type CSSProperties } from 'react'

interface FrogProps {
  className?: string
  style?: CSSProperties
  /** look：盯着田里的虫子；happy：捉完虫子眯眼笑 */
  pose?: 'look' | 'happy'
}

/** 故事主角小青蛙：蹲在田边，绿色肚皮白白 */
export function Frog({ className, style, pose = 'look' }: FrogProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-field-frog-body-${uid}`
  const belly = `ss-field-frog-belly-${uid}`
  const happy = pose === 'happy'

  return (
    <svg className={className} style={style} viewBox="0 0 200 180" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="26%" r="84%">
          <stop offset="0%" stopColor="#7fd65a" />
          <stop offset="55%" stopColor="#4fb83f" />
          <stop offset="100%" stopColor="#2f8a30" />
        </radialGradient>
        <radialGradient id={belly} cx="50%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#f3ffdf" />
          <stop offset="100%" stopColor="#d6f2b8" />
        </radialGradient>
      </defs>
      {/* 后腿 */}
      <path d="M52 132 C 26 130, 12 116, 8 98 C 26 102, 44 112, 58 124 Z" fill="#2f8a30" />
      <path d="M148 132 C 174 130, 188 116, 192 98 C 174 102, 156 112, 142 124 Z" fill="#2f8a30" />
      {/* 身体 */}
      <ellipse cx="100" cy="118" rx="58" ry="46" fill={`url(#${body})`} />
      <ellipse cx="100" cy="130" rx="38" ry="28" fill={`url(#${belly})`} />
      {/* 前腿 */}
      <path d="M70 138 C 62 150, 58 158, 56 168 M 130 138 C 138 150, 142 158, 144 168" stroke="#2f8a30" strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* 头与眼睛 */}
      <circle cx="72" cy="52" r="22" fill={`url(#${body})`} />
      <circle cx="128" cy="52" r="22" fill={`url(#${body})`} />
      {happy ? (
        <>
          <path d="M62 52 Q 72 42 82 52" stroke="#1c4d1d" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M118 52 Q 128 42 138 52" stroke="#1c4d1d" strokeWidth="5" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="74" cy="52" r="11" fill="#fff" />
          <circle cx="76" cy="53" r="5.5" fill="#1c4d1d" />
          <circle cx="78" cy="50" r="2" fill="#fff" />
          <circle cx="126" cy="52" r="11" fill="#fff" />
          <circle cx="128" cy="53" r="5.5" fill="#1c4d1d" />
          <circle cx="130" cy="50" r="2" fill="#fff" />
        </>
      )}
      {/* 嘴 */}
      {happy ? (
        <path d="M72 84 Q 100 106 128 84 Q 100 94 72 84 Z" fill="#2f6b2a" />
      ) : (
        <path d="M74 86 Q 100 98 126 86" stroke="#1c4d1d" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      )}
      {/* 腮红 */}
      <ellipse cx="60" cy="76" rx="8" ry="5" fill="#ffb3a0" opacity="0.55" />
      <ellipse cx="140" cy="76" rx="8" ry="5" fill="#ffb3a0" opacity="0.55" />
    </svg>
  )
}
