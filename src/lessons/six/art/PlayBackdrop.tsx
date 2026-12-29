import { useId } from 'react'
import { Flower, GrassTuft, SceneDefs } from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：夜晚的小草丛，深蓝天空挂着月牙，右边树枝上吊着一盏小灯笼 */
export function PlayBackdrop() {
  const id = useUid('six-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <defs>
        <linearGradient id={id('night')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2b3a72" />
          <stop offset="55%" stopColor="#46589a" />
          <stop offset="100%" stopColor="#7d8cc4" />
        </linearGradient>
        <linearGradient id={id('grassFar')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4c6f52" />
          <stop offset="100%" stopColor="#38583f" />
        </linearGradient>
        <linearGradient id={id('grassNear')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3f7a44" />
          <stop offset="100%" stopColor="#2c5c34" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${id('night')})`} />

      {/* 星星 */}
      <g fill="#fff6d8">
        <circle cx="150" cy="110" r="3" opacity="0.9" />
        <circle cx="320" cy="70" r="2.4" opacity="0.8" />
        <circle cx="520" cy="130" r="2.6" opacity="0.85" />
        <circle cx="700" cy="80" r="2.2" opacity="0.7" />
        <circle cx="900" cy="120" r="3" opacity="0.85" />
        <circle cx="1160" cy="90" r="2.4" opacity="0.8" />
        <circle cx="240" cy="200" r="2" opacity="0.7" />
        <circle cx="620" cy="190" r="2" opacity="0.7" />
      </g>

      {/* 月牙 */}
      <g>
        <circle cx="200" cy="150" r="46" fill="#fff3c4" opacity="0.95" />
        <circle cx="222" cy="138" r="40" fill={`url(#${id('night')})`} />
      </g>

      <g filter={`url(#${id('soft')})`}>
        <path d="M0 420 C 200 360, 380 390, 560 416 C 740 366, 940 386, 1120 414 C 1210 390, 1250 392, 1280 400 L 1280 520 L 0 520 Z" fill={`url(#${id('grassFar')})`} opacity="0.9" />
      </g>
      <path d="M-80 720 C 120 600, 300 540, 480 524 C 640 510, 760 548, 900 528 C 1040 508, 1180 580, 1360 720 Z" fill={`url(#${id('grassNear')})`} />

      {/* 右边树枝与灯笼 */}
      <path d="M1280 150 C 1180 168, 1110 206, 1050 260" fill="none" stroke="#6b4a2a" strokeWidth="16" strokeLinecap="round" />
      <line x1="1086" y1="218" x2="1086" y2="300" stroke="#6b4a2a" strokeWidth="5" strokeLinecap="round" />
      <g>
        <ellipse cx="1086" cy="348" rx="52" ry="58" fill="#f2a53a" stroke="#c97a1c" strokeWidth="5" />
        <ellipse cx="1086" cy="348" rx="30" ry="58" fill="#ffd97a" opacity="0.65" />
        <rect x="1066" y="286" width="40" height="14" rx="6" fill="#8a4c25" />
        <rect x="1066" y="396" width="40" height="14" rx="6" fill="#8a4c25" />
        <path d="M1086 410 L 1086 440" stroke="#c97a1c" strokeWidth="4" strokeLinecap="round" />
        <path d="M1076 440 L 1096 440" stroke="#e8921f" strokeWidth="5" strokeLinecap="round" />
      </g>

      <Flower x={180} y={706} s={1} color="#fff6b0" />
      <Flower x={230} y={716} s={0.85} color="#ffd6e2" core="#ff9a3d" />
      <Flower x={960} y={712} s={0.95} color="#fff" />
      <GrassTuft x={120} y={716} s={1.1} />
      <GrassTuft x={420} y={716} s={0.95} />
      <GrassTuft x={1120} y={716} s={1.1} />
    </svg>
  )
}
