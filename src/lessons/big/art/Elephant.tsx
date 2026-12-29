import { useId, type CSSProperties } from 'react'

interface ElephantProps {
  className?: string
  style?: CSSProperties
  /** look：盯着气球等吹大；happy：吹大气球后眯眼笑 */
  pose?: 'look' | 'happy'
}

/** 故事主角小大象：朝右站着，大耳朵、长鼻子，鼻尖牵着气球绳 */
export function Elephant({ className, style, pose = 'look' }: ElephantProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-big-elephant-body-${uid}`
  const ear = `ss-big-elephant-ear-${uid}`
  const happy = pose === 'happy'
  return (
    <svg className={className} style={style} viewBox="0 0 240 210" aria-hidden focusable="false">
      <defs>
        <radialGradient id={body} cx="38%" cy="26%" r="86%">
          <stop offset="0%" stopColor="#b9cde0" />
          <stop offset="48%" stopColor="#8fb0cb" />
          <stop offset="100%" stopColor="#6e92b0" />
        </radialGradient>
        <linearGradient id={ear} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe3ec" />
          <stop offset="100%" stopColor="#f7b9cc" />
        </linearGradient>
      </defs>
      {/* 脚底影子 */}
      <ellipse cx="118" cy="192" rx="72" ry="10" fill="#1e3a14" opacity="0.16" />

      {/* 后腿与前腿 */}
      <g fill={`url(#${body})`}>
        <rect x="70" y="140" width="26" height="48" rx="11" />
        <rect x="128" y="140" width="26" height="48" rx="11" />
      </g>
      <g fill="#e9f2f8" opacity="0.85">
        <ellipse cx="83" cy="186" rx="9" ry="4" />
        <ellipse cx="141" cy="186" rx="9" ry="4" />
      </g>

      {/* 尾巴 */}
      <path d="M56 118 C 34 122, 24 138, 26 154" stroke="#6e92b0" strokeWidth="7" strokeLinecap="round" fill="none" />
      <circle cx="26" cy="158" r="8" fill="#5b7f9e" />

      {/* 身体 */}
      <ellipse cx="112" cy="112" rx="62" ry="52" fill={`url(#${body})`} />
      <ellipse cx="100" cy="128" rx="42" ry="30" fill="#7d9db8" opacity="0.4" />

      {/* 大耳朵 */}
      <ellipse cx="86" cy="76" rx="30" ry="40" fill={`url(#${ear})`} stroke="#7d9db8" strokeWidth="4" />
      <ellipse cx="90" cy="80" rx="18" ry="26" fill="#f7b9cc" opacity="0.55" />

      {/* 头 */}
      <circle cx="146" cy="74" r="42" fill={`url(#${body})`} />

      {/* 长鼻子：向上卷起，牵着气球绳 */}
      <path
        d="M178 84 C 196 92, 202 110, 196 128 C 192 140, 180 146, 172 140"
        stroke="#8fb0cb"
        strokeWidth="18"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M172 140 C 168 136, 170 130, 176 130" stroke="#6e92b0" strokeWidth="6" strokeLinecap="round" fill="none" />

      {/* 眼睛 */}
      {happy ? (
        <path d="M146 70 Q 156 60, 166 70" stroke="#2c4254" strokeWidth="5" strokeLinecap="round" fill="none" />
      ) : (
        <>
          <circle cx="158" cy="68" r="11" fill="#fff" />
          <circle cx="162" cy="69" r="6" fill="#24384a" />
          <circle cx="164" cy="66" r="2.2" fill="#fff" />
        </>
      )}

      {/* 腮红与嘴 */}
      <ellipse cx="140" cy="88" rx="9" ry="6" fill="#ffb7c4" opacity="0.55" />
      {happy ? (
        <path d="M150 88 Q 158 98, 168 88" stroke="#2c4254" strokeWidth="4" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M150 88 Q 156 94, 164 90" stroke="#2c4254" strokeWidth="4" strokeLinecap="round" fill="none" />
      )}

      {/* 额头小毛 */}
      <path d="M138 34 C 134 24, 146 20, 152 28 C 148 30, 144 32, 144 36 Z" fill="#5b7f9e" />
    </svg>
  )
}
