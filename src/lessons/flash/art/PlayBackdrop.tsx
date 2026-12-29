import { useId } from 'react'
import { Cloud, SceneDefs } from '@/art/backgrounds'

function useUid(prefix: string): (name: string) => string {
  const uid = useId().replace(/:/g, '')
  return (name: string) => `ss-${prefix}-${name}-${uid}`
}

/** 玩环节背景：雷雨前的深蓝紫色夜空，乌云低压，远处山林剪影 */
export function PlayBackdrop() {
  const id = useUid('flash-play')
  return (
    <svg className="ss-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <SceneDefs id={id} />
      <defs>
        <linearGradient id={id('stormSky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#232650" />
          <stop offset="55%" stopColor="#37336b" />
          <stop offset="100%" stopColor="#5b4a80" />
        </linearGradient>
        <linearGradient id={id('hillFar')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c2a55" />
          <stop offset="100%" stopColor="#1e1d3e" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${id('stormSky')})`} />

      {/* 稀疏小星点 */}
      <g fill="#fff7d6" opacity="0.7">
        <circle cx="120" cy="86" r="2.6" />
        <circle cx="380" cy="140" r="2.2" />
        <circle cx="640" cy="70" r="2.8" />
        <circle cx="900" cy="120" r="2.4" />
        <circle cx="1160" cy="80" r="2.6" />
      </g>

      {/* 低压乌云 */}
      <Cloud x={250} y={150} s={1.1} opacity={0.85} fill="#56517e" />
      <Cloud x={640} y={118} s={1.25} opacity={0.88} fill="#4c4876" />
      <Cloud x={1010} y={156} s={1.05} opacity={0.85} fill="#56517e" />
      <Cloud x={430} y={238} s={0.9} opacity={0.7} fill="#5e5884" />
      <Cloud x={860} y={236} s={0.95} opacity={0.7} fill="#5e5884" />

      {/* 远处山林剪影 */}
      <g filter={`url(#${id('soft')})`}>
        <path d="M0 540 C 200 500, 420 516, 640 544 C 860 512, 1080 520, 1280 540 L 1280 720 L 0 720 Z" fill={`url(#${id('hillFar')})`} opacity="0.92" />
      </g>
      <g fill="#181735">
        <path d="M120 660 l 26 -70 26 70 Z" />
        <path d="M138 612 l 18 -44 18 44 Z" />
        <path d="M1160 672 l 24 -60 24 60 Z" />
        <path d="M1176 628 l 16 -38 16 38 Z" />
        <path d="M260 704 q 6 -18 12 0 Z" />
        <path d="M880 704 q 6 -16 12 0 Z" />
        <path d="M1120 706 q 6 -18 12 0 Z" />
      </g>
    </svg>
  )
}
