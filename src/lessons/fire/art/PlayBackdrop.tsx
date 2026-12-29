import { useId } from 'react'

/** 玩环节背景：傍晚的小空地——暖色晚霞、星星、月牙和深色草地 */
export function PlayBackdrop() {
  const uid = useId().replace(/:/g, '')
  const sky = `ss-fire-backdrop-sky-${uid}`
  const ground = `ss-fire-backdrop-ground-${uid}`
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4c5196" />
          <stop offset="55%" stopColor="#8d6fb0" />
          <stop offset="100%" stopColor="#f7a86a" />
        </linearGradient>
        <linearGradient id={ground} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6f5a3c" />
          <stop offset="100%" stopColor="#47371f" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${sky})`} />
      {/* 星星 */}
      <g fill="#fff7d8">
        <circle cx="180" cy="96" r="3" />
        <circle cx="360" cy="64" r="2.4" />
        <circle cx="560" cy="118" r="2.6" />
        <circle cx="760" cy="72" r="3" />
        <circle cx="960" cy="110" r="2.4" />
        <circle cx="1120" cy="72" r="2.8" />
        <circle cx="1220" cy="148" r="2.2" />
        <circle cx="680" cy="150" r="2.2" />
      </g>
      {/* 月牙 */}
      <g>
        <circle cx="1080" cy="150" r="40" fill="#fff3b8" />
        <circle cx="1096" cy="142" r="36" fill="#6b5f9e" opacity="0.9" />
      </g>
      {/* 远林剪影 */}
      <g fill="#4a3d63" opacity="0.85">
        <path d="M0 400 L60 300 L120 400 Z" />
        <path d="M90 400 L150 320 L210 400 Z" />
        <path d="M1080 400 L1140 310 L1200 400 Z" />
        <path d="M1160 400 L1220 330 L1280 400 Z" />
      </g>
      {/* 草地 */}
      <path d="M0 430 C 240 410, 520 418, 760 432 C 1000 416, 1160 420, 1280 430 L 1280 720 L 0 720 Z" fill={`url(#${ground})`} />
      {/* 两侧灌木与树影，中间留给小火堆和狐狸 */}
      <g fill="#3d3a52">
        <ellipse cx="120" cy="640" rx="90" ry="58" />
        <ellipse cx="250" cy="676" rx="70" ry="40" />
        <ellipse cx="1160" cy="646" rx="90" ry="56" />
        <ellipse cx="1030" cy="680" rx="70" ry="38" />
      </g>
      <g fill="#5c4a2c" opacity="0.7">
        <ellipse cx="330" cy="700" rx="60" ry="16" />
        <ellipse cx="950" cy="702" rx="60" ry="16" />
      </g>
    </svg>
  )
}
