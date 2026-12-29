import { useId, type CSSProperties } from 'react'

interface WelcomeGuestProps {
  className?: string
  style?: CSSProperties
  detailed?: boolean
}

/** 招手的小客人：地图预览、认字卡共用；detailed 控制笑脸与风铃细节 */
export function WelcomeGuest({ className, style, detailed = true }: WelcomeGuestProps) {
  const uid = useId().replace(/:/g, '')
  const fur = `ss-come-guest-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 160 140" aria-hidden focusable="false">
      <defs>
        <radialGradient id={fur} cx="36%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#fff6ec" />
          <stop offset="60%" stopColor="#ffe9d6" />
          <stop offset="100%" stopColor="#f6cfae" />
        </radialGradient>
      </defs>
      {detailed && <ellipse cx="72" cy="128" rx="40" ry="7" fill="#3a2410" opacity="0.18" />}
      {/* 耳朵 */}
      <ellipse cx="52" cy="26" rx="10" ry="24" fill={`url(#${fur})`} transform="rotate(-10 52 26)" />
      <ellipse cx="92" cy="26" rx="10" ry="24" fill={`url(#${fur})`} transform="rotate(10 92 26)" />
      <ellipse cx="52" cy="28" rx="4.5" ry="14" fill="#ffc9d6" transform="rotate(-10 52 28)" />
      <ellipse cx="92" cy="28" rx="4.5" ry="14" fill="#ffc9d6" transform="rotate(10 92 28)" />
      {/* 身体 */}
      <ellipse cx="72" cy="106" rx="30" ry="22" fill={`url(#${fur})`} />
      {/* 招手的小爪子 */}
      <path d="M98 96 Q116 84 118 66" fill="none" stroke={`url(#${fur})`} strokeWidth="14" strokeLinecap="round" />
      <circle cx="118" cy="62" r="9" fill={`url(#${fur})`} />
      {/* 头 */}
      <circle cx="72" cy="66" r="30" fill={`url(#${fur})`} />
      <circle cx="61" cy="62" r="4" fill="#4a2f1d" />
      <circle cx="83" cy="62" r="4" fill="#4a2f1d" />
      <ellipse cx="72" cy="71" rx="4.5" ry="3.5" fill="#ff9db4" />
      <path d="M72 74 C69 78 65 78 63 76 M72 74 C75 78 79 78 81 76" stroke="#4a2f1d" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <ellipse cx="52" cy="70" rx="6" ry="4" fill="#ffd3dc" opacity="0.8" />
      <ellipse cx="92" cy="70" rx="6" ry="4" fill="#ffd3dc" opacity="0.8" />
      {/* 旁边的小风铃 */}
      {detailed && (
        <g>
          <line x1="134" y1="18" x2="134" y2="34" stroke="#8a6a45" strokeWidth="4" strokeLinecap="round" />
          <rect x="122" y="32" width="24" height="9" rx="4.5" fill="#a8794a" />
          <path d="M116 44 Q116 36 134 36 Q152 36 152 44 L152 52 Q152 59 145 59 L123 59 Q116 59 116 52 Z" fill="#ff9d6c" />
          <line x1="134" y1="59" x2="134" y2="74" stroke="#8a6a45" strokeWidth="3" strokeLinecap="round" />
          <circle cx="134" cy="78" r="6" fill="#e8733f" />
          <path d="M134 86 L144 100 L134 110 L124 100 Z" fill="#ffd0a6" />
        </g>
      )}
    </svg>
  )
}
