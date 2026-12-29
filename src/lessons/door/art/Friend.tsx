import { useId, type CSSProperties } from 'react'

interface FriendProps {
  className?: string
  style?: CSSProperties
  /** peek：从门后探头看；happy：门开后开心跳出来 */
  pose?: 'peek' | 'happy'
}

/** 门后的小白兔朋友：长耳朵、粉脸蛋，探头找小朋友玩 */
export function Friend({ className, style, pose = 'peek' }: FriendProps) {
  const uid = useId().replace(/:/g, '')
  const fur = `ss-door-friend-fur-${uid}`
  const ear = `ss-door-friend-ear-${uid}`
  const happy = pose === 'happy'
  return (
    <svg className={className} style={style} viewBox="0 0 160 170" aria-hidden focusable="false">
      <defs>
        <radialGradient id={fur} cx="38%" cy="28%" r="85%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#f2e7d8" />
          <stop offset="100%" stopColor="#ddc9b2" />
        </radialGradient>
        <linearGradient id={ear} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd6e0" />
          <stop offset="100%" stopColor="#f7a9bd" />
        </linearGradient>
      </defs>
      {/* 长耳朵 */}
      <g>
        <ellipse cx="54" cy="38" rx="14" ry="34" fill={`url(#${fur})`} transform="rotate(-10 54 38)" />
        <ellipse cx="54" cy="40" rx="7" ry="24" fill={`url(#${ear})`} transform="rotate(-10 54 40)" />
        <ellipse cx="106" cy="38" rx="14" ry="34" fill={`url(#${fur})`} transform="rotate(10 106 38)" />
        <ellipse cx="106" cy="40" rx="7" ry="24" fill={`url(#${ear})`} transform="rotate(10 106 40)" />
      </g>
      {/* 身体和头 */}
      <ellipse cx="80" cy="128" rx="42" ry="36" fill={`url(#${fur})`} />
      <circle cx="80" cy="86" r="42" fill={`url(#${fur})`} />
      {/* 腮帮 */}
      <ellipse cx="50" cy="96" rx="10" ry="6" fill="#ffb3c2" opacity="0.55" />
      <ellipse cx="110" cy="96" rx="10" ry="6" fill="#ffb3c2" opacity="0.55" />
      {/* 眼睛 */}
      {happy ? (
        <g stroke="#4a3324" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M56 82 Q64 74 72 82" />
          <path d="M88 82 Q96 74 104 82" />
        </g>
      ) : (
        <g>
          <circle cx="64" cy="84" r="8" fill="#4a3324" />
          <circle cx="66" cy="82" r="2.6" fill="#fff" />
          <circle cx="96" cy="84" r="8" fill="#4a3324" />
          <circle cx="98" cy="82" r="2.6" fill="#fff" />
        </g>
      )}
      {/* 鼻子和嘴 */}
      <path d="M76 96 L84 96 L80 101 Z" fill="#f2829a" />
      {happy ? (
        <path d="M68 106 Q80 118 92 106" stroke="#4a3324" strokeWidth="4" strokeLinecap="round" fill="none" />
      ) : (
        <g stroke="#4a3324" strokeWidth="3.4" strokeLinecap="round" fill="none">
          <path d="M80 101 Q80 107 74 109" />
          <path d="M80 101 Q80 107 86 109" />
        </g>
      )}
      {/* 门牙 */}
      <rect x="75" y="109" width="10" height="10" rx="2.5" fill="#fff" stroke="#d9c7b0" strokeWidth="1.6" />
      <path d="M80 109 L80 118" stroke="#d9c7b0" strokeWidth="1.4" />
      {/* 小手 */}
      <ellipse cx="44" cy="126" rx="10" ry="14" fill={`url(#${fur})`} />
      <ellipse cx="116" cy="126" rx="10" ry="14" fill={`url(#${fur})`} />
    </svg>
  )
}
