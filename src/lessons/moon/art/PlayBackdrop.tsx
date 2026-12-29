import { useId } from 'react'

/** 玩环节背景：深蓝色夜空、星星、月牙和远处的小树剪影 */
export function PlayBackdrop() {
  const uid = useId().replace(/:/g, '')
  const sky = `ss-moon-sky-${uid}`
  const hill = `ss-moon-hill-${uid}`
  const soft = `ss-moon-soft-${uid}`
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1d2350" />
          <stop offset="55%" stopColor="#35306b" />
          <stop offset="100%" stopColor="#5b4a86" />
        </linearGradient>
        <linearGradient id={hill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c2a55" />
          <stop offset="100%" stopColor="#1c1b3d" />
        </linearGradient>
        <filter id={soft} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <rect width="1280" height="720" fill={`url(#${sky})`} />

      {/* 星星 */}
      <g fill="#fff7d6">
        <circle cx="140" cy="96" r="3.4" opacity="0.9" />
        <circle cx="268" cy="168" r="2.6" opacity="0.75" />
        <circle cx="420" cy="74" r="3" opacity="0.85" />
        <circle cx="560" cy="150" r="2.4" opacity="0.7" />
        <circle cx="860" cy="86" r="3.2" opacity="0.85" />
        <circle cx="1120" cy="120" r="2.8" opacity="0.8" />
        <circle cx="1188" cy="220" r="2.4" opacity="0.7" />
        <circle cx="700" cy="190" r="2.6" opacity="0.7" />
      </g>
      <g fill="#fffbe8" opacity="0.9">
        <path d="M 196 150 l 5 13 13 5 -13 5 -5 13 -5 -13 -13 -5 13 -5 Z" />
        <path d="M 986 168 l 4 11 11 4 -11 4 -4 11 -4 -11 -11 -4 11 -4 Z" />
      </g>

      {/* 月牙（云在场景里从它前面拨开） */}
      <g filter={`url(#${soft})`}>
        <circle cx="812" cy="286" r="118" fill="#ffe27a" opacity="0.16" />
      </g>
      <path
        d="M 872 208 A 96 96 0 1 0 872 364 A 78 78 0 0 1 872 208 Z"
        fill="#ffd95e"
        opacity="0.96"
      />

      {/* 远处小树与山坡剪影 */}
      <g filter={`url(#${soft})`}>
        <path d="M0 560 C 200 520, 420 532, 640 558 C 860 528, 1080 536, 1280 556 L 1280 720 L 0 720 Z" fill={`url(#${hill})`} opacity="0.9" />
      </g>
      <g fill="#181735">
        <path d="M 120 600 l 22 -58 22 58 Z" />
        <path d="M 138 560 l 16 -40 16 40 Z" />
        <path d="M 1130 596 l 24 -62 24 62 Z" />
        <path d="M 1150 552 l 17 -42 17 42 Z" />
      </g>
    </svg>
  )
}
