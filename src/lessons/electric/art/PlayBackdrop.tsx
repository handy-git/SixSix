import { useId } from 'react'

/** 玩环节背景：傍晚的小房间，窗外是深蓝夜色，屋里暖光柔柔 */
export function PlayBackdrop() {
  const uid = useId().replace(/:/g, '')
  const wall = `ss-electric-wall-${uid}`
  const night = `ss-electric-night-${uid}`
  const floor = `ss-electric-floor-${uid}`
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <defs>
        <linearGradient id={wall} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe6c4" />
          <stop offset="100%" stopColor="#f7c99a" />
        </linearGradient>
        <linearGradient id={night} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a5a8c" />
          <stop offset="100%" stopColor="#6d8fb8" />
        </linearGradient>
        <linearGradient id={floor} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c98a4a" />
          <stop offset="100%" stopColor="#9c5f22" />
        </linearGradient>
      </defs>

      {/* 墙面 */}
      <rect width="1280" height="720" fill={`url(#${wall})`} />

      {/* 窗外夜色与月亮 */}
      <g>
        <rect x="96" y="86" width="300" height="250" rx="18" fill={`url(#${night})`} />
        <circle cx="330" cy="150" r="34" fill="#fff6d8" />
        <circle cx="318" cy="144" r="30" fill="#3a5a8c" opacity="0.55" />
        <circle cx="150" cy="130" r="4" fill="#fff" opacity="0.85" />
        <circle cx="210" cy="190" r="3" fill="#fff" opacity="0.75" />
        <circle cx="280" cy="110" r="3.5" fill="#fff" opacity="0.8" />
        <rect x="96" y="86" width="300" height="250" rx="18" fill="none" stroke="#9c5f22" strokeWidth="10" />
        <line x1="246" y1="86" x2="246" y2="336" stroke="#9c5f22" strokeWidth="8" />
        <line x1="96" y1="211" x2="396" y2="211" stroke="#9c5f22" strokeWidth="8" />
      </g>

      {/* 地面 */}
      <rect x="0" y="560" width="1280" height="160" fill={`url(#${floor})`} />
      <rect x="0" y="560" width="1280" height="14" fill="#8a4f1a" opacity="0.4" />

      {/* 暖光光斑 */}
      <ellipse cx="760" cy="430" rx="360" ry="180" fill="#fff0c0" opacity="0.28" />
    </svg>
  )
}
