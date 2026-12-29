import { useId } from 'react'

/** 玩环节背景：宁静的夜空——深蓝渐变天空、弯月、远山和散落的小星点 */
export function PlayBackdrop() {
  const uid = useId().replace(/:/g, '')
  const sky = `ss-one-play-sky-${uid}`
  const hill = `ss-one-play-hill-${uid}`
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2b3f7d" />
          <stop offset="55%" stopColor="#4a5d9e" />
          <stop offset="100%" stopColor="#7d86c4" />
        </linearGradient>
        <linearGradient id={hill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3f4f86" />
          <stop offset="100%" stopColor="#2c3a68" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${sky})`} />

      {/* 弯月与光晕 */}
      <circle cx="1052" cy="128" r="70" fill="#fff3b0" opacity="0.22" />
      <path d="M1068 92 A 46 46 0 1 0 1068 164 A 36 36 0 1 1 1068 92 Z" fill="#ffed9e" />

      {/* 远处散落的小星点 */}
      <g fill="#fff7d6" opacity="0.85">
        <circle cx="150" cy="110" r="3.5" />
        <circle cx="300" cy="180" r="2.6" />
        <circle cx="470" cy="96" r="3" />
        <circle cx="620" cy="170" r="2.4" />
        <circle cx="760" cy="92" r="3.2" />
        <circle cx="900" cy="186" r="2.6" />
        <circle cx="220" cy="260" r="2.4" />
        <circle cx="540" cy="250" r="2.8" />
        <circle cx="840" cy="260" r="2.4" />
      </g>

      {/* 两层远山 */}
      <path
        d="M0 430 C 180 372, 360 396, 540 430 C 720 378, 900 392, 1080 426 C 1170 404, 1230 410, 1280 418 L 1280 720 L 0 720 Z"
        fill="#5a679c"
        opacity="0.7"
      />
      <path
        d="M0 500 C 220 448, 440 466, 660 502 C 880 456, 1080 470, 1280 500 L 1280 720 L 0 720 Z"
        fill={`url(#${hill})`}
      />
    </svg>
  )
}
